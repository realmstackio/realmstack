#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Stopping RealmStack Development Services...${NC}"

# Set working directory to script location
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Stop services
docker-compose -f docker-compose-deps.yaml down

echo -e "${GREEN}Services stopped successfully${NC}"

# Ask if user wants to remove volumes
read -p "Do you want to remove database volumes? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    docker-compose -f docker-compose-deps.yaml down -v
    echo -e "${GREEN}Volumes removed${NC}"
fi