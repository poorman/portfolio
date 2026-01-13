# 🚀 Quick Start Guide

## Domain Configuration Complete! ✅

Your project has been configured with:
- **https://pbieda.com** → Frontend
- **https://admin.pbieda.com** → Sanity Studio

## Before You Deploy

### 1. Configure DNS (Do this first!)

Point both domains to your server's IP address:

**A Records:**
```
pbieda.com           → Your Server IP
admin.pbieda.com     → Your Server IP
```

Verify DNS is working:
```bash
dig pbieda.com +short
dig admin.pbieda.com +short
# Both should return your server's IP
```

### 2. Set Up Environment Variables

Edit `/home/pbieda/scripts/pbieda-portfolio/.env`:

```bash
cd /home/pbieda/scripts/pbieda-portfolio
nano .env
```

Add these values:
```env
SANITY_PROJECT_ID=your_actual_project_id
SANITY_API_TOKEN=your_actual_api_token
SANITY_WEBHOOK_SECRET=$(openssl rand -hex 32)
SANITY_DATASET=production
TRAEFIK_ACME_EMAIL=your_email@example.com
```

## Deploy in 2 Steps

### Option A: Automated Deployment (Recommended)

```bash
cd /home/pbieda/scripts/pbieda-portfolio
./deploy.sh
```

The script will:
- ✓ Check prerequisites
- ✓ Validate configuration
- ✓ Check DNS
- ✓ Build and start containers
- ✓ Generate SSL certificates

### Option B: Manual Deployment

```bash
cd /home/pbieda/scripts/pbieda-portfolio
docker-compose down
docker-compose up -d --build
docker-compose logs -f
```

## Access Your Sites

After deployment (wait ~2 minutes for SSL):

- **Frontend:** https://pbieda.com
- **Sanity Studio:** https://admin.pbieda.com
- **Local Frontend:** http://localhost:3012
- **Local Studio:** http://localhost:3013

## Post-Deployment

### 1. Configure Sanity CORS

1. Go to https://www.sanity.io/manage
2. Select your project
3. Settings → API → CORS Origins
4. Add:
   - `https://pbieda.com`
   - `https://admin.pbieda.com`
   - `http://localhost:3000`
   - `http://localhost:3013`

### 2. Add Content

1. Visit https://admin.pbieda.com
2. Sign in with your Sanity account
3. Add content (see SAMPLE_CONTENT.md)

### 3. Verify Frontend

Visit https://pbieda.com to see your portfolio live!

## Common Commands

```bash
# Navigate to project
cd /home/pbieda/scripts/pbieda-portfolio

# View all logs
docker-compose logs -f

# View Traefik logs (SSL certificate generation)
docker-compose logs -f traefik

# View frontend logs
docker-compose logs -f frontend

# View studio logs
docker-compose logs -f sanity-studio

# Check status
docker-compose ps

# Restart all services
docker-compose restart

# Stop everything
docker-compose down

# Rebuild and restart
docker-compose up -d --build
```

## Troubleshooting

### SSL Certificate Not Working

Wait 2-5 minutes after first deployment. Check logs:
```bash
docker-compose logs traefik | grep -i certificate
```

### Site Not Loading

1. Check DNS: `dig pbieda.com +short`
2. Check containers: `docker-compose ps`
3. Check logs: `docker-compose logs -f`

### Need to Start Over

```bash
cd /home/pbieda/scripts/pbieda-portfolio
docker-compose down -v
docker system prune -a -f
./deploy.sh
```

## Files Changed

- ✅ `docker-compose.yml` - Updated with proper domain routing
- ✅ `DOMAIN_SETUP.md` - Detailed setup guide
- ✅ `deploy.sh` - Automated deployment script
- ✅ `QUICK_START.md` - This file

## Need More Help?

- Detailed guide: `DOMAIN_SETUP.md`
- Deployment info: `DEPLOYMENT.md`
- Sample content: `SAMPLE_CONTENT.md`

## Architecture Overview

```
┌─────────────────────────────────────────────┐
│         Internet (Ports 80/443)             │
└──────────────────┬──────────────────────────┘
                   │
                   ▼
         ┌─────────────────┐
         │     Traefik     │
         │  (Load Balancer │
         │   & SSL/TLS)    │
         └────────┬────────┘
                  │
        ┌─────────┴─────────┐
        │                   │
        ▼                   ▼
┌──────────────┐   ┌──────────────────┐
│   Frontend   │   │  Sanity Studio   │
│  (Next.js)   │   │   (Port 3333)    │
│ Port 3000    │   │                  │
│              │   │                  │
│ pbieda.com   │   │ admin.pbieda.com │
└──────────────┘   └──────────────────┘
```

## Success Checklist

- [ ] DNS configured for both domains
- [ ] .env file configured with real values
- [ ] Deployment script executed successfully
- [ ] SSL certificates generated (check logs)
- [ ] https://pbieda.com loads
- [ ] https://admin.pbieda.com loads
- [ ] Sanity CORS configured
- [ ] Content added to Sanity Studio
- [ ] Frontend displays content correctly

---

**Ready to deploy?** Run: `./deploy.sh`


