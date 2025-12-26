#!/bin/bash
# LinkedEye-FinSpot Docker Image Build Script
# Build and push Docker images to registry

set -e

# Configuration
REGISTRY="${REGISTRY:-registry.gitlab.com/finspot-le-dev/fs-le-dev-finspot-incident-tool}"
IMAGE_TAG="${IMAGE_TAG:-latest}"
BUILD_DATE=$(date -u +'%Y-%m-%dT%H:%M:%SZ')
GIT_COMMIT=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "=========================================="
echo "LinkedEye-FinSpot Docker Image Builder"
echo "=========================================="
echo "Registry: $REGISTRY"
echo "Tag: $IMAGE_TAG"
echo "Git Commit: $GIT_COMMIT"
echo "Build Date: $BUILD_DATE"
echo ""

# Function to build image
build_image() {
    local context=$1
    local dockerfile=$2
    local image_name=$3
    local build_args=$4

    echo -e "${YELLOW}Building $image_name...${NC}"

    docker build \
        --file "$context/$dockerfile" \
        --tag "$REGISTRY/$image_name:$IMAGE_TAG" \
        --tag "$REGISTRY/$image_name:$GIT_COMMIT" \
        --build-arg BUILD_DATE="$BUILD_DATE" \
        --build-arg GIT_COMMIT="$GIT_COMMIT" \
        $build_args \
        "$context"

    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Successfully built $image_name${NC}"
    else
        echo -e "${RED}✗ Failed to build $image_name${NC}"
        exit 1
    fi
}

# Function to push image
push_image() {
    local image_name=$1

    echo -e "${YELLOW}Pushing $image_name...${NC}"

    docker push "$REGISTRY/$image_name:$IMAGE_TAG"
    docker push "$REGISTRY/$image_name:$GIT_COMMIT"

    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Successfully pushed $image_name${NC}"
    else
        echo -e "${RED}✗ Failed to push $image_name${NC}"
        exit 1
    fi
}

# Parse arguments
BUILD_ONLY=false
PUSH_ONLY=false
BUILD_BACKEND=true
BUILD_FRONTEND=true
BUILD_MIGRATION=true

while [[ $# -gt 0 ]]; do
    case $1 in
        --build-only)
            BUILD_ONLY=true
            shift
            ;;
        --push-only)
            PUSH_ONLY=true
            shift
            ;;
        --backend-only)
            BUILD_FRONTEND=false
            BUILD_MIGRATION=false
            shift
            ;;
        --frontend-only)
            BUILD_BACKEND=false
            BUILD_MIGRATION=false
            shift
            ;;
        --migration-only)
            BUILD_BACKEND=false
            BUILD_FRONTEND=false
            shift
            ;;
        --tag)
            IMAGE_TAG="$2"
            shift 2
            ;;
        --help)
            echo "Usage: $0 [OPTIONS]"
            echo ""
            echo "Options:"
            echo "  --build-only      Only build images, don't push"
            echo "  --push-only       Only push images, don't build"
            echo "  --backend-only    Only build/push backend image"
            echo "  --frontend-only   Only build/push frontend image"
            echo "  --migration-only  Only build/push migration image"
            echo "  --tag TAG         Use specific tag (default: latest)"
            echo "  --help            Show this help message"
            exit 0
            ;;
        *)
            echo -e "${RED}Unknown option: $1${NC}"
            exit 1
            ;;
    esac
done

# Build images
if [ "$PUSH_ONLY" = false ]; then
    echo ""
    echo "=========================================="
    echo "Building Docker Images"
    echo "=========================================="

    if [ "$BUILD_BACKEND" = true ]; then
        build_image "backend" "Dockerfile" "backend"
    fi

    if [ "$BUILD_MIGRATION" = true ]; then
        build_image "backend" "Dockerfile.migration" "migration"
    fi

    if [ "$BUILD_FRONTEND" = true ]; then
        build_image "frontend" "Dockerfile" "frontend"
    fi
fi

# Push images
if [ "$BUILD_ONLY" = false ]; then
    echo ""
    echo "=========================================="
    echo "Pushing Docker Images"
    echo "=========================================="

    # Login to registry (if needed)
    if [ -n "$CI_REGISTRY_USER" ] && [ -n "$CI_REGISTRY_PASSWORD" ]; then
        echo "Logging into registry..."
        echo "$CI_REGISTRY_PASSWORD" | docker login -u "$CI_REGISTRY_USER" --password-stdin "$REGISTRY"
    fi

    if [ "$BUILD_BACKEND" = true ]; then
        push_image "backend"
    fi

    if [ "$BUILD_MIGRATION" = true ]; then
        push_image "migration"
    fi

    if [ "$BUILD_FRONTEND" = true ]; then
        push_image "frontend"
    fi
fi

echo ""
echo "=========================================="
echo -e "${GREEN}Build & Push Complete!${NC}"
echo "=========================================="
echo ""
echo "Images built:"
[ "$BUILD_BACKEND" = true ] && echo "  - $REGISTRY/backend:$IMAGE_TAG"
[ "$BUILD_MIGRATION" = true ] && echo "  - $REGISTRY/migration:$IMAGE_TAG"
[ "$BUILD_FRONTEND" = true ] && echo "  - $REGISTRY/frontend:$IMAGE_TAG"
