#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}RealmStack Development Database Setup${NC}"
echo "======================================="

# Set working directory to script location
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}Error: Docker is not running${NC}"
    echo "Please start Docker and try again"
    exit 1
fi

# Start dependencies with docker-compose
echo -e "${YELLOW}Starting PostgreSQL and Redis...${NC}"
docker-compose -f docker-compose-deps.yaml up -d

# Wait for PostgreSQL to be ready
echo -e "${YELLOW}Waiting for PostgreSQL to be ready...${NC}"
MAX_ATTEMPTS=30
ATTEMPT=0

while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
    if docker-compose -f docker-compose-deps.yaml exec -T postgres pg_isready -U dev -d realmstack > /dev/null 2>&1; then
        echo -e "${GREEN}PostgreSQL is ready!${NC}"
        break
    fi
    ATTEMPT=$((ATTEMPT+1))
    echo "Waiting for PostgreSQL... (attempt $ATTEMPT/$MAX_ATTEMPTS)"
    sleep 2
done

if [ $ATTEMPT -eq $MAX_ATTEMPTS ]; then
    echo -e "${RED}PostgreSQL failed to start${NC}"
    exit 1
fi

# Check Redis connectivity
echo -e "${YELLOW}Checking Redis connectivity...${NC}"
if docker-compose -f docker-compose-deps.yaml exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo -e "${GREEN}Redis is ready!${NC}"
else
    echo -e "${RED}Redis connection failed${NC}"
    exit 1
fi

# Set up environment variable for Prisma
export DATABASE_URL="postgresql://dev:dev@localhost:5432/realmstack?schema=public"

# Navigate to control-plane directory
cd ../../control-plane

# Generate Prisma Client
echo -e "${YELLOW}Generating Prisma Client...${NC}"
pnpm prisma generate

# Run database migrations
echo -e "${YELLOW}Running database migrations...${NC}"
pnpm prisma migrate dev --name init

# Optional: Seed the database if seed script exists
if [ -f "prisma/seed.ts" ] || [ -f "prisma/seed.js" ]; then
    echo -e "${YELLOW}Seeding database...${NC}"
    pnpm prisma db seed
fi

echo -e "${GREEN}✅ Database setup complete!${NC}"
echo ""
echo "Connection details:"
echo "  PostgreSQL: postgresql://dev:dev@localhost:5432/realmstack"
echo "  Redis: redis://localhost:6379"
echo ""
echo "To stop the services, run: ./stop-db.sh"
echo "To view logs, run: docker-compose -f docker-compose-deps.yaml logs -f"