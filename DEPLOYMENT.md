# Deployment Guide - Vercel

Your project is now ready for deployment to Vercel!

## Quick Deploy

### Option 1: Using Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel** (if not already logged in):
   ```bash
   vercel login
   ```

3. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

   Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No** (for first deployment)
   - Project name: **kakatiya-coir-industries** (or your preferred name)
   - Directory: **./** (current directory)
   - Override settings? **No**

### Option 2: Using Vercel Dashboard (Easier)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your Git repository OR drag and drop the `dist` folder
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click "Deploy"

### Option 3: GitHub Integration (Best for Continuous Deployment)

1. Push your code to GitHub
2. Go to Vercel Dashboard
3. Click "Add New Project"
4. Import from GitHub
5. Vercel will auto-detect Vite and configure everything

## Build Status

✅ Project has been built successfully
✅ `vercel.json` configuration file created
✅ Build output in `dist/` folder is ready

## What's Configured

- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Routing**: Configured for React Router (HashRouter)

## After Deployment

Once deployed, Vercel will provide you with:
- A production URL (e.g., `https://kakatiya-coir-industries.vercel.app`)
- Automatic HTTPS
- Global CDN distribution
- Custom domain support (optional)

## Notes

- The project uses HashRouter, so all routes will work correctly
- No environment variables are required for basic deployment
- The build is optimized and ready for production

