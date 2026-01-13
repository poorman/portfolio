# Deployment Guide

Complete step-by-step guide to deploy your portfolio website.

## Prerequisites

✅ Docker and Docker Compose installed  
✅ Domain (pbieda.com) pointed to your server's IP  
✅ Reverse proxy (nginx/Caddy) configured for SSL

## Step 1: Create Sanity Project

1. Go to https://www.sanity.io/manage
2. Click "Create Project"
3. Choose a name (e.g., "PBieda Portfolio")
4. Select a region close to your users
5. Note your **Project ID**

## Step 2: Get API Token

1. In Sanity dashboard, go to **Settings → API**
2. Click **Add API Token**
3. Name: "Production"
4. Permissions: **Editor**
5. Copy and save the token securely

## Step 3: Configure Environment

Create `.env` file in `/home/pbieda/scripts/pbieda-portfolio/`:

```bash
cd /home/pbieda/scripts/pbieda-portfolio
cat > .env << 'EOF'
SANITY_PROJECT_ID=your_project_id_here
SANITY_API_TOKEN=your_token_here
SANITY_WEBHOOK_SECRET=$(openssl rand -hex 32)
SANITY_DATASET=production
EOF
```

Replace `your_project_id_here` and `your_token_here` with actual values.

## Step 4: Build and Deploy Containers

```bash
cd /home/pbieda/scripts/pbieda-portfolio

# Build images
docker-compose build

# Start containers
docker-compose up -d

# Check status
docker-compose ps
```

Expected output:
```
NAME                   STATUS    PORTS
pbieda-frontend        running   0.0.0.0:3012->3000/tcp
pbieda-sanity-studio   running   0.0.0.0:3013->3333/tcp
```

## Step 5: Access Sanity Studio

1. Open http://localhost:3013 (or https://admin.pbieda.com if you set up a subdomain)
2. Sign in with your Sanity account
3. You should see the PBieda Portfolio Studio

## Step 6: Add Initial Content

Follow the `SAMPLE_CONTENT.md` guide to add:

1. **Profile** - Your bio and contact info
2. **Author** - Your author profile for blog posts
3. **Categories** - Blog categories
4. **Skills** - Your technical skills
5. **Experience** - Work history
6. **Projects** - Portfolio projects
7. **Blog Posts** - At least 3 posts

## Step 7: Configure Webhooks

For real-time content updates:

1. In Sanity Studio, go to **Settings → API → Webhooks**
2. Click **Create webhook**
3. Configure:
   - **Name:** Production Revalidation
   - **URL:** `https://pbieda.com/api/revalidate?secret=YOUR_WEBHOOK_SECRET`
   - **Dataset:** production
   - **Trigger on:** Create, Update, Delete
   - **Filter:** Leave empty (all documents)
   - **HTTP method:** POST
   - **API version:** v2021-03-25

4. Replace `YOUR_WEBHOOK_SECRET` with the value from your `.env` file

5. Click **Save**

## Step 8: Verify Frontend

1. Open https://pbieda.com (or http://localhost:3012)
2. You should see your portfolio with all the content you added
3. Test navigation to all pages

## Step 9: Test Real-Time Updates

1. Edit a blog post in Sanity Studio
2. Save changes
3. Within 60 seconds, check the frontend
4. Changes should appear automatically

## Step 10: Monitor Containers

```bash
# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f frontend
docker-compose logs -f sanity-studio

# Check resource usage
docker stats
```

## Troubleshooting

### Frontend not loading

```bash
# Check frontend logs
docker-compose logs frontend

# Common issue: Missing environment variables
docker-compose exec frontend env | grep SANITY
```

### Sanity Studio not accessible

```bash
# Check studio logs
docker-compose logs sanity-studio

# Restart studio
docker-compose restart sanity-studio
```

### Content not updating

1. Verify webhook is configured correctly
2. Check webhook deliveries in Sanity dashboard
3. Test revalidation endpoint:
   ```bash
   curl -X POST "https://pbieda.com/api/revalidate?secret=YOUR_SECRET" \
     -H "Content-Type: application/json" \
     -d '{"_type":"blogPost"}'
   ```

### Port already in use

```bash
# Stop old container
docker stop sanity-portfolio

# Or change ports in docker-compose.yml
```

## Updating the Application

```bash
cd /home/pbieda/scripts/pbieda-portfolio

# Pull latest changes (if using git)
git pull

# Rebuild and restart
docker-compose down
docker-compose up -d --build

# Clean up old images
docker image prune -f
```

## Backup Strategy

### Sanity Content
Sanity automatically backs up your content. For additional backups:

```bash
# Export all data
npx sanity dataset export production backup.tar.gz

# Import data
npx sanity dataset import backup.tar.gz production
```

### Container Volumes
```bash
# Backup (if you added volumes later)
docker run --rm -v pbieda-data:/data -v $(pwd):/backup \
  alpine tar czf /backup/data-backup.tar.gz /data
```

## Performance Optimization

### Enable Gzip in Reverse Proxy

For nginx:
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
gzip_min_length 1000;
```

### CDN Integration
Consider using Cloudflare or similar CDN for:
- Static asset caching
- DDoS protection
- SSL/TLS termination
- Geographic distribution

### Image Optimization
Sanity automatically optimizes images. In your Next.js config:
```javascript
images: {
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920],
}
```

## Security Checklist

✅ Environment variables not committed to git  
✅ Sanity API token has minimal required permissions  
✅ Webhook secret is strong and random  
✅ SSL/TLS certificates configured  
✅ Regular security updates: `docker-compose pull && docker-compose up -d`  
✅ Firewall configured to allow only necessary ports  

## Production Checklist

✅ All environment variables set  
✅ Containers running and healthy  
✅ Domain resolves to correct IP  
✅ SSL certificate valid  
✅ All pages accessible  
✅ Real-time updates working  
✅ Sitemap.xml accessible at /sitemap.xml  
✅ robots.txt accessible at /robots.txt  
✅ Contact form functional  
✅ Images loading correctly  
✅ Mobile responsive  
✅ Performance score 90+ (test with Lighthouse)  

## Monitoring

Set up monitoring for:

- **Uptime:** Use UptimeRobot or similar
- **Performance:** Google Analytics or Plausible
- **Errors:** Sentry for error tracking
- **Logs:** Centralized logging (ELK stack or similar)

```bash
# Check container health
docker-compose ps

# Resource usage
docker stats

# Disk space
df -h
```

## Support

If you encounter issues:

1. Check logs: `docker-compose logs`
2. Verify environment variables
3. Test webhook configuration
4. Check Sanity Studio API health
5. Review Next.js build output

For Sanity-specific issues, check: https://www.sanity.io/help

