# Domain Setup Guide

## Overview

Your docker-compose.yml has been configured to route:
- **https://pbieda.com** → Frontend (Next.js)
- **https://admin.pbieda.com** → Sanity Studio

Traefik will automatically handle SSL certificates via Let's Encrypt.

## Prerequisites

Before starting, ensure:

1. ✅ Both domains point to your server's IP:
   ```bash
   # Check DNS resolution
   dig pbieda.com +short
   dig admin.pbieda.com +short
   ```
   Both should return your server's IP address.

2. ✅ Ports 80 and 443 are open:
   ```bash
   sudo ufw status
   # If needed:
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   ```

3. ✅ No other services are using ports 80/443:
   ```bash
   sudo netstat -tlnp | grep -E ':(80|443)'
   ```

## Step 1: Configure Environment Variables

Add the following to your `.env` file in `/home/pbieda/scripts/pbieda-portfolio/.env`:

```bash
# Sanity Configuration
SANITY_PROJECT_ID=your_project_id_here
SANITY_API_TOKEN=your_api_token_here
SANITY_WEBHOOK_SECRET=$(openssl rand -hex 32)
SANITY_DATASET=production

# Traefik Configuration
TRAEFIK_ACME_EMAIL=your_email@example.com
```

Replace:
- `your_project_id_here` with your Sanity project ID
- `your_api_token_here` with your Sanity API token
- `your_email@example.com` with your email for Let's Encrypt notifications

## Step 2: Deploy Services

```bash
cd /home/pbieda/scripts/pbieda-portfolio

# Build and start all services
docker-compose down
docker-compose up -d --build

# Check status
docker-compose ps

# Watch logs
docker-compose logs -f
```

Expected output:
```
NAME                   STATUS    PORTS
traefik                running   0.0.0.0:80->80/tcp, 0.0.0.0:443->443/tcp
pbieda-frontend        running   0.0.0.0:3012->3000/tcp
pbieda-sanity-studio   running   0.0.0.0:3013->3333/tcp
```

## Step 3: Verify SSL Certificate Generation

Traefik will automatically request SSL certificates. Monitor the process:

```bash
# Watch Traefik logs
docker-compose logs -f traefik

# Check certificate file
ls -lh /home/pbieda/scripts/pbieda-portfolio/traefik/acme.json
```

The acme.json file should grow in size once certificates are obtained.

## Step 4: Test Your Sites

### Frontend
```bash
# Test HTTP redirect to HTTPS
curl -I http://pbieda.com

# Test HTTPS
curl -I https://pbieda.com
```

Visit: **https://pbieda.com**

### Sanity Studio
```bash
# Test HTTP redirect to HTTPS
curl -I http://admin.pbieda.com

# Test HTTPS
curl -I https://admin.pbieda.com
```

Visit: **https://admin.pbieda.com**

## Step 5: Configure Sanity Studio CORS

1. Go to https://www.sanity.io/manage
2. Select your project
3. Go to **Settings → API → CORS Origins**
4. Add the following origins:
   - `https://pbieda.com`
   - `https://admin.pbieda.com`
   - `http://localhost:3000` (for local development)
   - `http://localhost:3013` (for local studio)

## Troubleshooting

### SSL Certificate Not Generated

If certificates aren't generated automatically:

1. **Check DNS**: Ensure domains resolve to your server
   ```bash
   dig pbieda.com +short
   dig admin.pbieda.com +short
   ```

2. **Check ports**: Verify ports 80/443 are accessible from internet
   ```bash
   # From another machine or use online tools
   nc -zv your-server-ip 80
   nc -zv your-server-ip 443
   ```

3. **Check Traefik logs**:
   ```bash
   docker-compose logs traefik | grep -i error
   ```

4. **Rate limit**: Let's Encrypt has rate limits. If you hit them, wait an hour and try again.

### Frontend Not Loading

```bash
# Check frontend logs
docker-compose logs frontend

# Verify environment variables
docker-compose exec frontend env | grep SANITY

# Restart frontend
docker-compose restart frontend
```

### Sanity Studio Not Accessible

```bash
# Check studio logs
docker-compose logs sanity-studio

# Restart studio
docker-compose restart sanity-studio
```

### Port Conflicts

If ports 80/443 are already in use:

```bash
# Find what's using the ports
sudo lsof -i :80
sudo lsof -i :443

# Stop conflicting services (e.g., nginx)
sudo systemctl stop nginx
sudo systemctl disable nginx
```

## Maintenance

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f frontend
docker-compose logs -f sanity-studio
docker-compose logs -f traefik
```

### Restart Services
```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart frontend
```

### Update and Redeploy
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

### Check Resource Usage
```bash
docker stats

# Check disk space
df -h
du -sh /home/pbieda/scripts/pbieda-portfolio
```

## Security Best Practices

1. ✅ Keep `.env` file secure (it's gitignored)
2. ✅ Regularly update containers: `docker-compose pull && docker-compose up -d`
3. ✅ Monitor logs for suspicious activity
4. ✅ Use strong Sanity API tokens
5. ✅ Keep webhook secret secure
6. ✅ Set up fail2ban for SSH protection

## Next Steps

After domains are working:

1. Add initial content to Sanity Studio at https://admin.pbieda.com
2. Configure webhooks in Sanity for real-time updates
3. Test frontend at https://pbieda.com
4. Set up monitoring (UptimeRobot, etc.)
5. Configure analytics (Google Analytics, Plausible, etc.)

## Quick Reference Commands

```bash
# Navigate to project
cd /home/pbieda/scripts/pbieda-portfolio

# Start services
docker-compose up -d

# Stop services
docker-compose down

# Rebuild and restart
docker-compose up -d --build

# View logs
docker-compose logs -f

# Check status
docker-compose ps

# Clean up
docker system prune -a
```

## Support

If you encounter issues, check:
1. Traefik logs: `docker-compose logs traefik`
2. DNS resolution: `dig pbieda.com +short`
3. Port availability: `sudo netstat -tlnp | grep -E ':(80|443)'`
4. Certificate file: `ls -lh traefik/acme.json`


