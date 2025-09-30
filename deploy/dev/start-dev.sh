#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${GREEN}RealmStack Development Environment${NC}"
echo "===================================="

# Set working directory to script location
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Function to cleanup on exit
cleanup() {
    echo -e "\n${YELLOW}Shutting down...${NC}"
    # Kill all background processes
    jobs -p | xargs -r kill 2>/dev/null
    exit 0
}

# Set up trap for cleanup
trap cleanup INT TERM

# Check if dependencies are running
echo -e "${YELLOW}Checking database services...${NC}"
if ! docker-compose -f docker-compose-deps.yaml ps | grep -q "Up"; then
    echo -e "${YELLOW}Starting database services...${NC}"
    ./setup-db.sh
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to start database services${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}Database services are already running${NC}"
    # Run sync to ensure schema is up to date
    ./sync-db.sh
fi

echo ""
echo -e "${BLUE}Starting development servers...${NC}"
echo "==============================="

# Export environment variables
export DATABASE_URL="postgresql://dev:dev@localhost:5432/realmstack?schema=public"
export REDIS_URL="redis://localhost:6379"

# Start control-plane
echo -e "${YELLOW}Starting Control Plane...${NC}"
cd ../../control-plane
pnpm dev &
CONTROL_PLANE_PID=$!

# Start console (if it exists)
if [ -d "../console" ]; then
    echo -e "${YELLOW}Starting Console...${NC}"
    cd ../console
    if [ -f "package.json" ]; then
        pnpm dev &
        CONSOLE_PID=$!
    fi
fi

# Display running services
echo ""
echo -e "${GREEN}✅ Development environment is running!${NC}"
echo ""
echo "Services:"
echo "  📦 PostgreSQL: postgresql://localhost:5432/realmstack"
echo "  🗄️  Redis: redis://localhost:6379"
echo "  🎮 Control Plane: http://localhost:3000"
if [ -n "$CONSOLE_PID" ]; then
    echo "  🖥️  Console: http://localhost:3001"
fi
echo ""
echo "Tools:"
echo "  Prisma Studio: cd control-plane && pnpm prisma:studio"
echo "  View logs: docker-compose -f ${SCRIPT_DIR}/docker-compose-deps.yaml logs -f"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop all services${NC}"

# Wait for background processes
wait