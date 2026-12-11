#!/bin/bash

# Configuration
DOCKER_USERNAME="bfdevs2025"
REPO="nepaxis"
VERSION="1.3.0"

# Initial State
BUILD_BACKEND=false
PUSH_FLAG="--load"

# Parse flags
while getopts "bp" opt; do
    case $opt in
        b) BUILD_BACKEND=true ;;
        p) PUSH_FLAG="--push" ;;
        *) echo "Usage: $0 [-b] [-p]"; exit 1 ;;
    esac
done

# The site (frontend + CMS) is one Next app, so the backend image is the only one
BUILD_BACKEND=true

# Ensure builder exists
docker buildx create --name amd64builder --use 2>/dev/null || docker buildx use amd64builder

echo "🔨 Starting AMD64 build process..."
[ "$PUSH_FLAG" == "--push" ] && echo "🚀 Push mode enabled."

# Backend Build
if [ "$BUILD_BACKEND" = true ]; then
    echo "📦 Building backend..."
    docker buildx build \
        --platform linux/amd64 \
        -f apps/backend/Dockerfile \
        -t $DOCKER_USERNAME/$REPO:backend-latest \
        -t $DOCKER_USERNAME/$REPO:backend-v$VERSION \
        $PUSH_FLAG .
fi

echo "✅ Task completed using $PUSH_FLAG"
