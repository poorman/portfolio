# Quick Start Guide

Get your portfolio up and running in 5 minutes!

## ⚡ Fast Setup

### 1. Get Sanity Credentials (2 minutes)

1. Visit https://www.sanity.io/manage
2. Create a new project (or use existing)
3. Copy your Project ID
4. Go to API settings → Create token with "Editor" permissions

### 2. Configure (1 minute)

```bash
cd /home/pbieda/scripts/pbieda-portfolio

# Create .env file
cat > .env << EOF
SANITY_PROJECT_ID=paste-your-project-id-here
SANITY_API_TOKEN=paste-your-token-here
SANITY_WEBHOOK_SECRET=$(openssl rand -hex 32)
SANITY_DATASET=production
EOF
```

### 3. Deploy (2 minutes)

```bash
# Build and start containers
docker-compose up -d --build

# Check status
docker-compose ps
```

## ✅ Verify

**Sanity Studio:** http://localhost:3013  
**Frontend:** http://localhost:3012 (pbieda.com)

## 📝 Next Steps

1. **Add Content:**
   - Open Sanity Studio (http://localhost:3013)
   - Follow `SAMPLE_CONTENT.md` to add your profile, projects, and blog posts

2. **Configure Webhooks:**
   - In Sanity Studio: Settings → API → Webhooks
   - URL: `https://pbieda.com/api/revalidate?secret=YOUR_SECRET`
   - Get secret from your `.env` file

3. **Test Real-Time Updates:**
   - Edit content in Sanity Studio
   - Check frontend updates within 60 seconds

## 🚀 Production Checklist

Before going live:

- [ ] Add your profile information
- [ ] Create at least 3 blog posts
- [ ] Add 3-5 projects
- [ ] Configure webhook for real-time updates
- [ ] Test all pages (/, /about, /projects, /blog, /contact)
- [ ] Verify SSL certificate on pbieda.com
- [ ] Check mobile responsiveness
- [ ] Run Lighthouse audit (target: 90+)

## 🛠️ Common Commands

```bash
# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Rebuild after code changes
docker-compose up -d --build

# Stop everything
docker-compose down

# View resource usage
docker stats
```

## 💡 Tips

1. **Content First:** Add your profile and at least one blog post before testing the frontend
2. **Sample Content:** Use the examples in `SAMPLE_CONTENT.md` for inspiration
3. **Real-Time Updates:** Webhook must be configured for instant content updates
4. **Performance:** Images are automatically optimized by Sanity and Next.js

## 📚 Documentation

- **Deployment Guide:** See `DEPLOYMENT.md` for detailed production setup
- **Sample Content:** See `SAMPLE_CONTENT.md` for blog post templates
- **Main README:** See `README.md` for architecture overview

## 🆘 Troubleshooting

### Containers won't start
```bash
# Check if ports are available
lsof -i :3012
lsof -i :3013

# View detailed logs
docker-compose logs
```

### Frontend shows no content
- Make sure you've added content in Sanity Studio first
- Check Sanity Project ID in .env
- Verify API token has correct permissions

### Real-time updates not working
- Verify webhook is configured in Sanity
- Check webhook secret matches .env file
- Test endpoint: `curl -X POST "http://localhost:3012/api/revalidate?secret=YOUR_SECRET"`

## 🎯 Success Criteria

Your portfolio is ready when:

✅ Sanity Studio loads and you can create content  
✅ Frontend displays your content  
✅ All navigation links work  
✅ Images load correctly  
✅ Blog posts have syntax highlighting  
✅ Contact form is functional  
✅ Site is responsive on mobile  
✅ Real-time updates work after editing content  

## 🚀 You're Ready!

Once everything is working:
1. Add your actual content
2. Customize colors/theme if desired
3. Deploy to production
4. Share your portfolio link

**Your professional portfolio is now live on pbieda.com!** 🎉

