#!/bin/bash
# Development mode script - enables hot-reload without rebuilding containers

echo "Starting development mode with hot-reload..."
echo "Changes to source files will be reflected immediately without rebuilding!"

# Stop production containers if running
docker-compose down frontend 2>/dev/null

# Start development mode
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d frontend

echo ""
echo "✅ Development mode started!"
echo "📝 Edit files in ./frontend/src and changes will appear automatically"
echo "🌐 Frontend available at: http://localhost:3012"
echo ""
echo "To stop development mode and return to production:"
echo "  docker-compose -f docker-compose.yml -f docker-compose.dev.yml down frontend"
echo "  docker-compose up -d frontend"

