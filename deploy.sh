#!/bin/bash
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}    PBieda Portfolio Deployment Script${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

PROJECT_DIR="/home/pbieda/scripts/pbieda-portfolio"
cd "$PROJECT_DIR"

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
echo -e "${YELLOW}[1/6]${NC} Checking prerequisites..."

if ! command_exists docker; then
    echo -e "${RED}✗ Docker is not installed${NC}"
    exit 1
fi

if ! command_exists docker-compose; then
    echo -e "${RED}✗ Docker Compose is not installed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Docker and Docker Compose are installed${NC}"
echo ""

# Check .env file
echo -e "${YELLOW}[2/6]${NC} Checking environment configuration..."

if [ ! -f ".env" ]; then
    echo -e "${RED}✗ .env file not found!${NC}"
    echo -e "${YELLOW}Creating .env template...${NC}"
    cat > .env << 'EOF'
# Sanity Configuration
SANITY_PROJECT_ID=your_project_id_here
SANITY_API_TOKEN=your_api_token_here
SANITY_WEBHOOK_SECRET=$(openssl rand -hex 32)
SANITY_DATASET=production

# Traefik Configuration
TRAEFIK_ACME_EMAIL=your_email@example.com
EOF
    echo -e "${YELLOW}⚠ Please edit .env file with your actual values${NC}"
    echo -e "${YELLOW}⚠ Then run this script again${NC}"
    exit 1
fi

# Check if .env has placeholder values
if grep -q "your_project_id_here" .env || grep -q "your_email@example.com" .env; then
    echo -e "${RED}✗ .env file contains placeholder values${NC}"
    echo -e "${YELLOW}⚠ Please edit .env file with your actual values${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Environment configuration looks good${NC}"
echo ""

# Check DNS resolution
echo -e "${YELLOW}[3/6]${NC} Checking DNS resolution..."

PRIMARY_DOMAIN="pbieda.com"
ADMIN_DOMAIN="admin.pbieda.com"

if command_exists dig; then
    PRIMARY_IP=$(dig +short "$PRIMARY_DOMAIN" | head -n 1)
    ADMIN_IP=$(dig +short "$ADMIN_DOMAIN" | head -n 1)
    SERVER_IP=$(curl -s ifconfig.me || echo "unknown")
    
    echo -e "  ${PRIMARY_DOMAIN} → ${PRIMARY_IP}"
    echo -e "  ${ADMIN_DOMAIN} → ${ADMIN_IP}"
    echo -e "  Server IP → ${SERVER_IP}"
    
    if [ "$PRIMARY_IP" = "$SERVER_IP" ] && [ "$ADMIN_IP" = "$SERVER_IP" ]; then
        echo -e "${GREEN}✓ DNS is correctly configured${NC}"
    else
        echo -e "${YELLOW}⚠ DNS might not be pointing to this server${NC}"
        echo -e "${YELLOW}⚠ SSL certificates may fail to generate${NC}"
    fi
else
    echo -e "${YELLOW}⚠ dig command not found, skipping DNS check${NC}"
fi
echo ""

# Check port availability
echo -e "${YELLOW}[4/6]${NC} Checking port availability..."

PORT_80_IN_USE=$(sudo netstat -tlnp 2>/dev/null | grep ":80 " | grep -v docker | wc -l || echo "0")
PORT_443_IN_USE=$(sudo netstat -tlnp 2>/dev/null | grep ":443 " | grep -v docker | wc -l || echo "0")

if [ "$PORT_80_IN_USE" -eq 0 ] && [ "$PORT_443_IN_USE" -eq 0 ]; then
    echo -e "${GREEN}✓ Ports 80 and 443 are available${NC}"
elif docker ps --format '{{.Names}}' | grep -q traefik; then
    echo -e "${GREEN}✓ Ports are used by existing Traefik container${NC}"
else
    echo -e "${YELLOW}⚠ Ports 80 or 443 might be in use by another service${NC}"
    echo -e "${YELLOW}⚠ You may need to stop conflicting services${NC}"
fi
echo ""

# Build and deploy
echo -e "${YELLOW}[5/6]${NC} Building and deploying containers..."

echo -e "${BLUE}Stopping existing containers...${NC}"
docker-compose down

echo -e "${BLUE}Building images...${NC}"
docker-compose build

echo -e "${BLUE}Starting containers...${NC}"
docker-compose up -d

echo -e "${GREEN}✓ Containers are starting${NC}"
echo ""

# Wait for containers to be healthy
echo -e "${YELLOW}[6/6]${NC} Waiting for containers to be ready..."
sleep 10

# Check container status
echo -e "${BLUE}Container status:${NC}"
docker-compose ps

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✓ Deployment complete!${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

echo -e "${BLUE}Access your sites:${NC}"
echo -e "  Frontend:      ${GREEN}https://${PRIMARY_DOMAIN}${NC}"
echo -e "  Sanity Studio: ${GREEN}https://${ADMIN_DOMAIN}${NC}"
echo ""

echo -e "${YELLOW}Note:${NC} SSL certificates will be automatically generated."
echo -e "      This may take a few minutes on first deployment."
echo ""

echo -e "${BLUE}Useful commands:${NC}"
echo -e "  View logs:       ${GREEN}docker-compose logs -f${NC}"
echo -e "  Check status:    ${GREEN}docker-compose ps${NC}"
echo -e "  Restart:         ${GREEN}docker-compose restart${NC}"
echo -e "  Stop:            ${GREEN}docker-compose down${NC}"
echo ""

echo -e "${BLUE}Monitor logs for SSL certificate generation:${NC}"
echo -e "  ${GREEN}docker-compose logs -f traefik${NC}"
echo ""

# Offer to tail logs
read -p "$(echo -e ${YELLOW}Do you want to view the logs now? [y/N]: ${NC})" -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    docker-compose logs -f
fi


