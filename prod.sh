#!/bin/bash
# Production mode script - returns to production build

echo "Switching to production mode..."

# Stop development containers
docker-compose -f docker-compose.yml -f docker-compose.dev.yml down frontend 2>/dev/null

# Rebuild and start production
docker-compose up -d --build frontend

echo ""
echo "✅ Production mode started!"
echo "📦 Production build is optimized and cached"
echo "🌐 Frontend available at: http://localhost:3012"
echo ""
echo "To switch back to development mode with hot-reload:"
echo "  ./dev.sh"

