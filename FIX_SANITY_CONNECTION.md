# Fix Sanity Studio Connection Issue

## Problem
Projects created in Sanity Studio are not displaying at https://pbieda.com/projects

## Root Cause
The `SANITY_API_TOKEN` environment variable is set to `placeholder-token` instead of a real API token from Sanity.io.

## Solution

### Step 1: Get Your Sanity API Token

1. Go to **https://www.sanity.io/manage**
2. Select your project: **rp5mo9a2**
3. Go to **Settings → API → Tokens**
4. Click **Add API Token**
5. Configure:
   - **Name:** Production Frontend
   - **Permissions:** **Viewer** (read-only is sufficient for frontend)
   - Or use **Editor** if you want webhooks to work
6. **Copy the token** (you won't be able to see it again!)

### Step 2: Update Environment Variables

Edit the `.env` file:

```bash
cd /home/pbieda/scripts/pbieda-portfolio
nano .env
```

Update this line:
```env
SANITY_API_TOKEN=placeholder-token  # ❌ CHANGE THIS
```

To your real token:
```env
SANITY_API_TOKEN=sk_your_real_token_here  # ✅ Real token
```

### Step 3: Rebuild and Restart Frontend

```bash
cd /home/pbieda/scripts/pbieda-portfolio
docker-compose down
docker-compose up -d --build
```

### Step 4: Verify the Fix

1. Wait 30 seconds for the container to start
2. Visit **https://pbieda.com/projects**
3. Your project should now appear!

## Additional Checks

### Check if Project is Published

In Sanity Studio (https://admin.pbieda.com):
1. Go to **Projects** in the left sidebar
2. Click on your project
3. Make sure the document is **Published** (not just saved as draft)
4. Click **Publish** in the bottom right if needed

### Check CORS Settings (Optional)

If you still have issues after adding the token:

1. Go to https://www.sanity.io/manage
2. Select your project
3. Go to **Settings → API → CORS Origins**
4. Add these origins if not already there:
   - `https://pbieda.com`
   - `https://admin.pbieda.com`
   - `http://localhost:3000`

## Current Configuration

Your Sanity setup:
- **Project ID:** `rp5mo9a2`
- **Dataset:** `production`
- **Frontend:** https://pbieda.com
- **Studio:** https://admin.pbieda.com

## Testing

After fixing the token, test the API connection:

```bash
# This should return your project data
curl "https://rp5mo9a2.api.sanity.io/v2021-10-21/data/query/production?query=*%5B_type%20%3D%3D%20%22project%22%5D"
```

## Common Issues

### Issue 1: Token Still Not Working
- **Solution:** Make sure you copied the FULL token including the `sk_` prefix
- **Check:** The token should look like `sk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Issue 2: Projects Still Not Showing
- **Solution:** Clear Next.js cache:
  ```bash
  docker-compose down
  docker volume prune -f  # Remove any cached volumes
  docker-compose up -d --build
  ```

### Issue 3: "No projects found" still appears
- **Solution:** Check Sanity Studio at https://admin.pbieda.com
  - Make sure your project has all required fields:
    - ✅ Title
    - ✅ Slug (click "Generate" if empty)
    - ✅ Description
  - Click **Publish** (not just Save Draft)

## Quick Fix Command

```bash
# One-line fix (after updating .env)
cd /home/pbieda/scripts/pbieda-portfolio && docker-compose down && docker-compose up -d --build && sleep 10 && curl https://pbieda.com/projects | grep -o "No projects found" && echo "Still need to fix token" || echo "Fixed!"
```

---

**Status:** Awaiting Sanity API token update


