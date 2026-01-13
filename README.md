# PBieda Portfolio Website

A professional portfolio website with blog functionality, built with Sanity CMS and Next.js 14.

## Architecture

- **Sanity Studio** (Port 3013): CMS interface for content management
- **Next.js Frontend** (Port 3012): Public-facing portfolio website on pbieda.com
- **Real-time updates**: Webhooks trigger ISR rebuilds for instant content updates

## Tech Stack

### Backend (Sanity Studio)
- Sanity CMS v3
- TypeScript
- Custom schemas for:
  - Profile
  - Experience
  - Projects
  - Blog Posts
  - Skills
  - Testimonials

### Frontend (Next.js)
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Sanity Client
- ISR (Incremental Static Regeneration)
- SEO optimized
- Syntax highlighting for code blocks

## Getting Started

### Prerequisites
- Docker and Docker Compose
- A Sanity account (free at https://www.sanity.io)

### Setup

1. **Create a Sanity Project**
   ```bash
   # Visit https://www.sanity.io/manage
   # Create a new project and get your Project ID
   ```

2. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your Sanity credentials
   ```

3. **Build and Run with Docker**
   ```bash
   docker-compose up -d --build
   ```

4. **Access the Applications**
   - Sanity Studio: http://localhost:3013
   - Frontend: http://localhost:3012 (or https://pbieda.com)

### Initial Setup

1. Open Sanity Studio at http://localhost:3013
2. Create your profile
3. Add your experience, skills, and projects
4. Write your first blog post
5. Visit http://localhost:3012 to see your live portfolio

## Features

### Portfolio
- Professional hero section
- Experience timeline
- Skills showcase with proficiency levels
- Project gallery with filtering
- Testimonials section

### Blog
- Rich text editor with Portable Text
- Code syntax highlighting
- Image uploads with captions
- Categories and tags
- SEO optimization
- Featured posts

### Performance
- ISR for real-time updates without full rebuilds
- Image optimization with Next.js Image
- Responsive design
- Dark mode
- Lighthouse score 95+

## Development

### Local Development (without Docker)

**Sanity Studio:**
```bash
cd sanity-studio
npm install
npm run dev
# Runs on http://localhost:3333
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

## Deployment

### Production Deployment

1. Ensure your `.env` file has production values
2. Build and deploy:
   ```bash
   docker-compose up -d --build
   ```

3. Configure your reverse proxy (nginx, Caddy, etc.) to point pbieda.com to port 3012

### Webhooks for Real-Time Updates

Configure a webhook in Sanity Studio:
- URL: `https://pbieda.com/api/revalidate`
- Secret: Use the value from your `SANITY_WEBHOOK_SECRET` environment variable
- Trigger on: Create, Update, Delete

## Content Management

### Creating Blog Posts
1. Go to Sanity Studio
2. Navigate to "Blog Post"
3. Create a new post with:
   - Title and slug
   - Featured image
   - Categories and tags
   - Rich content with code blocks
   - SEO metadata

### Managing Projects
1. Go to "Project" in Sanity Studio
2. Add project details:
   - Title, description, and detailed content
   - Tech stack
   - Images
   - GitHub and live demo links
   - Mark as featured to show on homepage

## Maintenance

### Updating Dependencies
```bash
# Sanity Studio
cd sanity-studio && npm update

# Frontend
cd frontend && npm update
```

### Backup
Regular backups of Sanity data are automatically handled by Sanity's cloud platform.

## License

© 2025 PBieda. All rights reserved.

