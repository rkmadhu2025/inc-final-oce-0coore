#!/bin/bash
# ============================================
# LinkedEye-FinSpot Kubernetes Deployment Script
# Enterprise ITSM & Incident Management Platform
# ============================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
NAMESPACE="linkedeye-finspot"
K8S_DIR="./k8s"

# Functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if kubectl is installed
check_prerequisites() {
    log_info "Checking prerequisites..."

    if ! command -v kubectl &> /dev/null; then
        log_error "kubectl is not installed. Please install kubectl first."
        exit 1
    fi

    # Check kubectl connection
    if ! kubectl cluster-info &> /dev/null; then
        log_error "Cannot connect to Kubernetes cluster. Please check your kubeconfig."
        exit 1
    fi

    log_success "Prerequisites check passed."
}

# Create namespace
create_namespace() {
    log_info "Creating namespace..."
    kubectl apply -f ${K8S_DIR}/01-namespace.yaml
    log_success "Namespace created/updated."
}

# Create secrets
create_secrets() {
    log_info "Creating secrets..."
    kubectl apply -f ${K8S_DIR}/02-secrets.yaml
    log_success "Secrets created/updated."
}

# Create configmaps
create_configmaps() {
    log_info "Creating ConfigMaps..."
    kubectl apply -f ${K8S_DIR}/03-configmap.yaml
    log_success "ConfigMaps created/updated."
}

# Run database migrations
run_migrations() {
    log_info "Running database migrations..."

    # Delete old migration jobs if they exist
    kubectl delete job linkedeye-db-init -n ${NAMESPACE} --ignore-not-found
    kubectl delete job linkedeye-db-migration -n ${NAMESPACE} --ignore-not-found

    # Apply migration jobs
    kubectl apply -f ${K8S_DIR}/07-migration-job.yaml

    # Wait for db-init job to complete
    log_info "Waiting for database initialization..."
    kubectl wait --for=condition=complete job/linkedeye-db-init -n ${NAMESPACE} --timeout=300s || {
        log_warning "Database init job timed out or failed. Check logs with: kubectl logs job/linkedeye-db-init -n ${NAMESPACE}"
    }

    # Wait for migration job to complete
    log_info "Waiting for database migration..."
    kubectl wait --for=condition=complete job/linkedeye-db-migration -n ${NAMESPACE} --timeout=600s || {
        log_warning "Migration job timed out or failed. Check logs with: kubectl logs job/linkedeye-db-migration -n ${NAMESPACE}"
    }

    log_success "Database migrations completed."
}

# Deploy backend
deploy_backend() {
    log_info "Deploying backend..."
    kubectl apply -f ${K8S_DIR}/04-backend-deployment.yaml

    # Wait for deployment to be ready
    log_info "Waiting for backend deployment to be ready..."
    kubectl rollout status deployment/linkedeye-backend -n ${NAMESPACE} --timeout=300s

    log_success "Backend deployed successfully."
}

# Deploy frontend
deploy_frontend() {
    log_info "Deploying frontend..."
    kubectl apply -f ${K8S_DIR}/05-frontend-deployment.yaml

    # Wait for deployment to be ready
    log_info "Waiting for frontend deployment to be ready..."
    kubectl rollout status deployment/linkedeye-frontend -n ${NAMESPACE} --timeout=300s

    log_success "Frontend deployed successfully."
}

# Create ingress
create_ingress() {
    log_info "Creating Ingress..."
    kubectl apply -f ${K8S_DIR}/06-ingress.yaml
    log_success "Ingress created/updated."
}

# Show deployment status
show_status() {
    echo ""
    log_info "=========================================="
    log_info "Deployment Status"
    log_info "=========================================="
    echo ""

    echo "Pods:"
    kubectl get pods -n ${NAMESPACE} -o wide
    echo ""

    echo "Services:"
    kubectl get svc -n ${NAMESPACE}
    echo ""

    echo "Ingress:"
    kubectl get ingress -n ${NAMESPACE}
    echo ""

    echo "HPA:"
    kubectl get hpa -n ${NAMESPACE}
    echo ""
}

# Full deployment
full_deploy() {
    log_info "=========================================="
    log_info "Starting Full Deployment"
    log_info "=========================================="
    echo ""

    check_prerequisites
    create_namespace
    create_secrets
    create_configmaps
    run_migrations
    deploy_backend
    deploy_frontend
    create_ingress
    show_status

    echo ""
    log_success "=========================================="
    log_success "Deployment Complete!"
    log_success "=========================================="
    echo ""
    log_info "Frontend URL: https://fs-le-dev-inc.finspot.in"
    log_info "Backend API: https://fs-le-dev-inc.api.finspot.in"
    echo ""
}

# Rollback deployment
rollback() {
    log_info "Rolling back deployments..."

    kubectl rollout undo deployment/linkedeye-backend -n ${NAMESPACE}
    kubectl rollout undo deployment/linkedeye-frontend -n ${NAMESPACE}

    log_success "Rollback complete."
}

# Clean up
cleanup() {
    log_warning "This will delete all resources in namespace ${NAMESPACE}!"
    read -p "Are you sure? (yes/no): " confirm

    if [ "$confirm" = "yes" ]; then
        log_info "Cleaning up..."
        kubectl delete namespace ${NAMESPACE} --ignore-not-found
        log_success "Cleanup complete."
    else
        log_info "Cleanup cancelled."
    fi
}

# Help
show_help() {
    echo "LinkedEye-FinSpot Deployment Script"
    echo ""
    echo "Usage: $0 [command]"
    echo ""
    echo "Commands:"
    echo "  deploy      Full deployment (default)"
    echo "  namespace   Create namespace only"
    echo "  secrets     Create secrets only"
    echo "  config      Create configmaps only"
    echo "  migrate     Run migrations only"
    echo "  backend     Deploy backend only"
    echo "  frontend    Deploy frontend only"
    echo "  ingress     Create ingress only"
    echo "  status      Show deployment status"
    echo "  rollback    Rollback to previous version"
    echo "  cleanup     Delete all resources"
    echo "  help        Show this help message"
    echo ""
}

# Main
case "${1:-deploy}" in
    deploy)
        full_deploy
        ;;
    namespace)
        create_namespace
        ;;
    secrets)
        create_secrets
        ;;
    config)
        create_configmaps
        ;;
    migrate)
        run_migrations
        ;;
    backend)
        deploy_backend
        ;;
    frontend)
        deploy_frontend
        ;;
    ingress)
        create_ingress
        ;;
    status)
        show_status
        ;;
    rollback)
        rollback
        ;;
    cleanup)
        cleanup
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        log_error "Unknown command: $1"
        show_help
        exit 1
        ;;
esac
