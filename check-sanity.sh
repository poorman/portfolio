#!/bin/bash

# Sanity Connection Diagnostic Script

echo "========================================"
echo "  Sanity Studio Connection Checker"
echo "========================================"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ .env file not found!"
    echo "   Create .env file with SANITY_API_TOKEN"
    exit 1
fi

# Load environment variables
source .env

echo "📋 Configuration:"
echo "   Project ID: ${SANITY_PROJECT_ID}"
echo "   Dataset: ${SANITY_DATASET:-production}"
echo ""

# Check if token is placeholder
if [ "$SANITY_API_TOKEN" = "placeholder-token" ] || [ -z "$SANITY_API_TOKEN" ]; then
    echo "❌ SANITY_API_TOKEN is not set properly!"
    echo ""
    echo "🔧 How to fix:"
    echo "   1. Go to https://www.sanity.io/manage"
    echo "   2. Select your project (${SANITY_PROJECT_ID})"
    echo "   3. Go to Settings → API → Tokens"
    echo "   4. Create a new token with 'Viewer' or 'Editor' permissions"
    echo "   5. Update .env file with: SANITY_API_TOKEN=sk_your_token_here"
    echo "   6. Rebuild: docker-compose down && docker-compose up -d --build"
    echo ""
    exit 1
fi

echo "✅ API Token is set"
echo ""

# Test Sanity API connection
echo "🔍 Testing Sanity API connection..."
RESPONSE=$(curl -s "https://${SANITY_PROJECT_ID}.api.sanity.io/v2021-10-21/data/query/production?query=*%5B_type%20%3D%3D%20%22project%22%5D")

if echo "$RESPONSE" | grep -q "error"; then
    echo "❌ API Error:"
    echo "$RESPONSE" | jq -r '.error.description' 2>/dev/null || echo "$RESPONSE"
    echo ""
    echo "🔧 Possible issues:"
    echo "   - Invalid API token"
    echo "   - Project ID mismatch"
    echo "   - CORS configuration"
    exit 1
fi

# Count projects
PROJECT_COUNT=$(echo "$RESPONSE" | jq -r '.result | length' 2>/dev/null || echo "0")

if [ "$PROJECT_COUNT" = "0" ] || [ -z "$PROJECT_COUNT" ]; then
    echo "⚠️  No projects found in Sanity"
    echo ""
    echo "📝 Next steps:"
    echo "   1. Go to https://admin.pbieda.com"
    echo "   2. Sign in with Google"
    echo "   3. Create a new Project"
    echo "   4. Fill in all required fields (Title, Slug, Description)"
    echo "   5. Click 'Publish' (not just Save Draft)"
    echo ""
    exit 0
fi

echo "✅ Found $PROJECT_COUNT project(s) in Sanity!"
echo ""

# Show project details
echo "📦 Projects:"
echo "$RESPONSE" | jq -r '.result[] | "   - \(.title) (slug: \(.slug.current))"' 2>/dev/null || echo "   Unable to parse project details"
echo ""

# Check if frontend can access
echo "🌐 Checking frontend..."
FRONTEND_CHECK=$(curl -s https://pbieda.com/projects)

if echo "$FRONTEND_CHECK" | grep -q "No projects found"; then
    echo "❌ Frontend cannot fetch projects"
    echo ""
    echo "🔧 Try rebuilding:"
    echo "   docker-compose down"
    echo "   docker-compose up -d --build"
    echo ""
elif echo "$FRONTEND_CHECK" | grep -qi "project"; then
    echo "✅ Frontend is displaying projects!"
else
    echo "⚠️  Unable to determine frontend status"
fi

echo ""
echo "========================================"
echo "  Check complete!"
echo "========================================"


