#!/bin/bash
# LinkedEye-FinSpot Kubernetes Deployment Script
# Deploy application to Kubernetes cluster

set -e

# Configuration
NAMESPACE="${NAMESPACE:-linkedeye-finspot}"
K8S_DIR="${K8S_DIR:-./k8s}"
IMAGE_TAG="${IMAGE_TAG:-latest}"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo "=========================================="
echo "LinkedEye-FinSpot K8s Deployment"
echo "=========================================="
echo "Namespace: $NAMESPACE"
echo "K8s Directory: $K8S_DIR"
echo "Image Tag: $IMAGE_TAG"
echo ""

# Function to check if kubectl is available
check_kubectl() {
    if ! command -v kubectl &> /dev/null; then
        echo -e "${RED}kubectl is not installed or not in PATH${NC}"
        exit 1
    fi
}

# Function to check cluster connection
check_cluster() {
    echo -e "${YELLOW}Checking cluster connection...${NC}"
    if kubectl cluster-info &> /dev/null; then
        echo -e "${GREEN}✓ Connected to cluster${NC}"
    else
        echo -e "${RED}✗ Cannot connect to cluster${NC}"
        exit 1
    fi
}

# Function to apply manifest
apply_manifest() {
    local file=$1
    local description=$2

    echo -e "${BLUE}Applying: $description${NC}"
    kubectl apply -f "$file"

    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Applied successfully${NC}"
    else
        echo -e "${RED}✗ Failed to apply${NC}"
        exit 1
    fi
}

# Function to wait for job completion
wait_for_job() {
    local job_name=$1
    local timeout=${2:-300}

    echo -e "${YELLOW}Waiting for job $job_name to complete (timeout: ${timeout}s)...${NC}"

    if kubectl wait --for=condition=complete --timeout=${timeout}s job/$job_name -n $NAMESPACE 2>/dev/null; then
        echo -e "${GREEN}✓ Job $job_name completed successfully${NC}"
        return 0
    else
        # Check if job failed
        local status=$(kubectl get job $job_name -n $NAMESPACE -o jsonpath='{.status.conditions[?(@.type=="Failed")].status}' 2>/dev/null)
        if [ "$status" = "True" ]; then
            echo -e "${RED}✗ Job $job_name failed${NC}"
            kubectl logs job/$job_name -n $NAMESPACE --tail=50
            return 1
        fi
        echo -e "${YELLOW}! Job $job_name is still running${NC}"
        return 0
    fi
}

# Function to wait for deployment
wait_for_deployment() {
    local deployment=$1
    local timeout=${2:-300}

    echo -e "${YELLOW}Waiting for deployment $deployment to be ready (timeout: ${timeout}s)...${NC}"

    if kubectl rollout status deployment/$deployment -n $NAMESPACE --timeout=${timeout}s; then
        echo -e "${GREEN}✓ Deployment $deployment is ready${NC}"
    else
        echo -e "${RED}✗ Deployment $deployment failed to become ready${NC}"
        kubectl describe deployment $deployment -n $NAMESPACE
        exit 1
    fi
}

# Parse arguments
RUN_MIGRATION=true
SKIP_DB_INIT=false
DRY_RUN=false
WAIT_FOR_READY=true

while [[ $# -gt 0 ]]; do
    case $1 in
        --no-migration)
            RUN_MIGRATION=false
            shift
            ;;
        --skip-db-init)
            SKIP_DB_INIT=true
            shift
            ;;
        --dry-run)
            DRY_RUN=true
            shift
            ;;
        --no-wait)
            WAIT_FOR_READY=false
            shift
            ;;
        --namespace)
            NAMESPACE="$2"
            shift 2
            ;;
        --tag)
            IMAGE_TAG="$2"
            shift 2
            ;;
        --help)
            echo "Usage: $0 [OPTIONS]"
            echo ""
            echo "Options:"
            echo "  --no-migration    Skip running migration jobs"
            echo "  --skip-db-init    Skip database initialization job"
            echo "  --dry-run         Only show what would be applied"
            echo "  --no-wait         Don't wait for deployments to be ready"
            echo "  --namespace NS    Use specific namespace (default: linkedeye-finspot)"
            echo "  --tag TAG         Use specific image tag (default: latest)"
            echo "  --help            Show this help message"
            exit 0
            ;;
        *)
            echo -e "${RED}Unknown option: $1${NC}"
            exit 1
            ;;
    esac
done

# Check prerequisites
check_kubectl
check_cluster

# Dry run mode
if [ "$DRY_RUN" = true ]; then
    echo ""
    echo -e "${YELLOW}DRY RUN MODE - No changes will be applied${NC}"
    echo ""
    kubectl apply -f "$K8S_DIR" --dry-run=client
    exit 0
fi

echo ""
echo "=========================================="
echo "Step 1: Create Namespace & Base Resources"
echo "=========================================="

apply_manifest "$K8S_DIR/01-namespace.yaml" "Namespace"
apply_manifest "$K8S_DIR/02-secrets.yaml" "Secrets"
apply_manifest "$K8S_DIR/03-configmap.yaml" "ConfigMap"

# Run database initialization if needed
if [ "$RUN_MIGRATION" = true ]; then
    echo ""
    echo "=========================================="
    echo "Step 2: Database Initialization & Migration"
    echo "=========================================="

    # Delete old jobs if they exist
    echo "Cleaning up old migration jobs..."
    kubectl delete job linkedeye-db-init -n $NAMESPACE --ignore-not-found=true
    kubectl delete job linkedeye-db-migration -n $NAMESPACE --ignore-not-found=true

    if [ "$SKIP_DB_INIT" = false ]; then
        # Apply migration manifest (contains both jobs)
        apply_manifest "$K8S_DIR/07-migration-job.yaml" "Migration Jobs"

        # Wait for db-init job
        sleep 5
        wait_for_job "linkedeye-db-init" 300

        # Wait for migration job
        sleep 5
        wait_for_job "linkedeye-db-migration" 600
    else
        echo -e "${YELLOW}Skipping database initialization...${NC}"
        # Only run migration job
        kubectl apply -f - <<EOF
apiVersion: batch/v1
kind: Job
metadata:
  name: linkedeye-db-migration
  namespace: $NAMESPACE
spec:
  ttlSecondsAfterFinished: 600
  backoffLimit: 3
  template:
    spec:
      restartPolicy: OnFailure
      containers:
        - name: migration
          image: registry.gitlab.com/finspot-le-dev/fs-le-dev-finspot-incident-tool/backend:$IMAGE_TAG
          command: ["/bin/sh", "-c", "npx prisma migrate deploy"]
          envFrom:
            - secretRef:
                name: linkedeye-secrets
EOF
        wait_for_job "linkedeye-db-migration" 600
    fi
fi

echo ""
echo "=========================================="
echo "Step 3: Deploy Backend"
echo "=========================================="

apply_manifest "$K8S_DIR/04-backend-deployment.yaml" "Backend Deployment, Service & HPA"

if [ "$WAIT_FOR_READY" = true ]; then
    wait_for_deployment "linkedeye-backend" 300
fi

echo ""
echo "=========================================="
echo "Step 4: Deploy Frontend"
echo "=========================================="

apply_manifest "$K8S_DIR/05-frontend-deployment.yaml" "Frontend Deployment, Service & HPA"

if [ "$WAIT_FOR_READY" = true ]; then
    wait_for_deployment "linkedeye-frontend" 300
fi

echo ""
echo "=========================================="
echo "Step 5: Configure Ingress"
echo "=========================================="

apply_manifest "$K8S_DIR/06-ingress.yaml" "Ingress Rules"

echo ""
echo "=========================================="
echo -e "${GREEN}Deployment Complete!${NC}"
echo "=========================================="
echo ""
echo "Resources deployed in namespace: $NAMESPACE"
echo ""
echo "Services:"
kubectl get svc -n $NAMESPACE
echo ""
echo "Pods:"
kubectl get pods -n $NAMESPACE
echo ""
echo "Ingress:"
kubectl get ingress -n $NAMESPACE
echo ""
echo -e "${GREEN}Application URLs:${NC}"
echo "  Frontend: https://fs-le-dev-inc.finspot.in"
echo "  API: https://fs-le-dev-inc.api.finspot.in"
