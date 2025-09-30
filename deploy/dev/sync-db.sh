#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}RealmStack Database Sync${NC}"
echo "========================"

# Set working directory to script location
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Check if services are running
if ! docker-compose -f docker-compose-deps.yaml ps | grep -q "Up"; then
    echo -e "${YELLOW}Services are not running. Starting them...${NC}"
    ./setup-db.sh
    exit 0
fi

# Check PostgreSQL connectivity
echo -e "${YELLOW}Checking database connectivity...${NC}"
if ! docker-compose -f docker-compose-deps.yaml exec -T postgres pg_isready -U dev -d realmstack > /dev/null 2>&1; then
    echo -e "${RED}Cannot connect to PostgreSQL${NC}"
    echo "Run ./setup-db.sh to start the services"
    exit 1
fi

# Set up environment variable for Prisma
export DATABASE_URL="postgresql://dev:dev@localhost:5432/realmstack?schema=public"

# Navigate to control-plane directory
cd ../../control-plane

# Check for schema changes
echo -e "${YELLOW}Checking for schema changes...${NC}"

# Generate migration if needed
pnpm prisma migrate dev

# Generate Prisma Client
echo -e "${YELLOW}Regenerating Prisma Client...${NC}"
pnpm prisma generate

echo -e "${GREEN}✅ Database sync complete!${NC}"