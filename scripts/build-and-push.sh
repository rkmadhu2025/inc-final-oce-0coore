#!/bin/bash
# ============================================
# LinkedEye-FinSpot Docker Build & Push Script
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
REGISTRY="registry.gitlab.com/finspot-le-dev/fs-le-dev-finspot-incident-tool"
VERSION="${1:-latest}"
BUILD_DATE=$(date -u +'%Y-%m-%dT%H:%M:%SZ')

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

# Check if Docker is installed
check_prerequisites() {
    log_info "Checking prerequisites..."

    if ! command -v docker &> /dev/null; then
        log_error "Docker is not installed. Please install Docker first."
        exit 1
    fi

    # Check Docker daemon
    if ! docker info &> /dev/null; then
        log_error "Docker daemon is not running. Please start Docker."
        exit 1
    fi

    log_success "Prerequisites check passed."
}

# Login to registry
docker_login() {
    log_info "Logging in to GitLab Container Registry..."

    if [ -z "$GITLAB_TOKEN" ]; then
        log_warning "GITLAB_TOKEN not set. Attempting login with saved credentials..."
    else
        echo "$GITLAB_TOKEN" | docker login registry.gitlab.com -u gitlab-ci-token --password-stdin
    fi

    log_success "Docker login successful."
}

# Build backend image
build_backend() {
    log_info "Building backend image..."

    docker build \
        --build-arg BUILD_DATE="${BUILD_DATE}" \
        --build-arg VERSION="${VERSION}" \
        -t ${REGISTRY}/backend:${VERSION} \
        -t ${REGISTRY}/backend:latest \
        -f backend/Dockerfile \
        backend/

    log_success "Backend image built successfully."
}

# Build frontend image
build_frontend() {
    log_info "Building frontend image..."

    docker build \
        --build-arg BUILD_DATE="${BUILD_DATE}" \
        --build-arg VERSION="${VERSION}" \
        -t ${REGISTRY}/frontend:${VERSION} \
        -t ${REGISTRY}/frontend:latest \
        -f frontend/Dockerfile \
        frontend/

    log_success "Frontend image built successfully."
}

# Push backend image
push_backend() {
    log_info "Pushing backend image..."

    docker push ${REGISTRY}/backend:${VERSION}
    docker push ${REGISTRY}/backend:latest

    log_success "Backend image pushed successfully."
}

# Push frontend image
push_frontend() {
    log_info "Pushing frontend image..."

    docker push ${REGISTRY}/frontend:${VERSION}
    docker push ${REGISTRY}/frontend:latest

    log_success "Frontend image pushed successfully."
}

# Full build and push
full_build_push() {
    log_info "=========================================="
    log_info "Starting Build & Push Process"
    log_info "Version: ${VERSION}"
    log_info "=========================================="
    echo ""

    check_prerequisites
    docker_login
    build_backend
    build_frontend
    push_backend
    push_frontend

    echo ""
    log_success "=========================================="
    log_success "Build & Push Complete!"
    log_success "=========================================="
    echo ""
    log_info "Backend Image: ${REGISTRY}/backend:${VERSION}"
    log_info "Frontend Image: ${REGISTRY}/frontend:${VERSION}"
    echo ""
}

# Help
show_help() {
    echo "LinkedEye-FinSpot Docker Build & Push Script"
    echo ""
    echo "Usage: $0 [version] [command]"
    echo ""
    echo "Arguments:"
    echo "  version     Docker image version tag (default: latest)"
    echo ""
    echo "Commands:"
    echo "  all         Build and push all images (default)"
    echo "  build       Build all images only"
    echo "  push        Push all images only"
    echo "  backend     Build and push backend only"
    echo "  frontend    Build and push frontend only"
    echo "  help        Show this help message"
    echo ""
    echo "Environment Variables:"
    echo "  GITLAB_TOKEN    GitLab access token for registry login"
    echo ""
    echo "Examples:"
    echo "  $0                    # Build and push with 'latest' tag"
    echo "  $0 v1.0.0             # Build and push with 'v1.0.0' tag"
    echo "  $0 v1.0.0 backend     # Build and push backend only with 'v1.0.0' tag"
    echo ""
}

# Main
case "${2:-all}" in
    all)
        full_build_push
        ;;
    build)
        check_prerequisites
        build_backend
        build_frontend
        ;;
    push)
        check_prerequisites
        docker_login
        push_backend
        push_frontend
        ;;
    backend)
        check_prerequisites
        docker_login
        build_backend
        push_backend
        ;;
    frontend)
        check_prerequisites
        docker_login
        build_frontend
        push_frontend
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        log_error "Unknown command: $2"
        show_help
        exit 1
        ;;
esac
