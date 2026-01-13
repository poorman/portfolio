# Development Mode with Hot-Reload

This setup allows you to make changes to the frontend code and see them immediately without rebuilding Docker containers.

## Quick Start

### Start Development Mode (Hot-Reload Enabled)
```bash
./dev.sh
```

This will:
- Stop the production container
- Start a development container with source code mounted as volumes
- Enable Next.js hot-reload
- Changes to files in `./frontend/src` will appear immediately in the browser

### Return to Production Mode
```bash
./prod.sh
```

This will:
- Stop the development container
- Rebuild and start the production container
- Use optimized production build

## How It Works

**Development Mode:**
- Uses `docker-compose.dev.yml` override file
- Mounts `./frontend` directory as a volume into the container
- Runs `npm run dev` (Next.js development server)
- Changes to source files are immediately reflected

**Production Mode:**
- Uses the standard `docker-compose.yml`
- Builds optimized production bundle
- Runs `npm start` (Next.js production server)
- Faster, but requires rebuild for changes

## Manual Commands

If you prefer to run commands manually:

**Start development:**
```bash
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d frontend
```

**Stop development:**
```bash
docker-compose -f docker-compose.yml -f docker-compose.dev.yml down frontend
```

**View logs:**
```bash
docker-compose -f docker-compose.yml -f docker-compose.dev.yml logs -f frontend
```

## Notes

- Development mode uses more resources (no optimizations)
- Production mode is recommended for deployment
- Hot-reload works for most changes (React components, styles, etc.)
- Some changes (like `package.json` dependencies) still require container restart

