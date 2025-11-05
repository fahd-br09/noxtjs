# Deployment Guide

## Quick Start

Your portfolio website is ready to deploy! Here are the most popular deployment options:

## 1. Vercel (Recommended - Free)

Vercel is made by the creators of Next.js and offers the best experience:

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio-website.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

3. **Custom Domain** (Optional):
   - In Vercel dashboard, go to your project
   - Click "Domains"
   - Add your custom domain

## 2. Netlify (Free)

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Or connect your GitHub repository

## 3. Railway (Free tier available)

1. **Connect GitHub**:
   - Go to [railway.app](https://railway.app)
   - Connect your GitHub repository
   - Railway will auto-deploy

## 4. AWS Amplify

1. **Connect repository**:
   - Go to AWS Amplify console
   - Connect your GitHub repository
   - Configure build settings (auto-detected for Next.js)

## Environment Variables

If you add any environment variables later (like for a contact form API), make sure to add them in your deployment platform:

- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Environment Variables
- **Railway**: Project → Variables

## Build Commands

Most platforms auto-detect Next.js, but if needed:

- **Build Command**: `npm run build`
- **Start Command**: `npm start`
- **Dev Command**: `npm run dev`

## Custom Domain Setup

After deployment, you can add a custom domain:

1. **Buy a domain** from providers like:
   - Namecheap
   - GoDaddy
   - Google Domains
   - Cloudflare

2. **Configure DNS**:
   - Point your domain to your deployment platform
   - Each platform provides specific DNS instructions

## Performance Tips

Your site is already optimized, but for even better performance:

1. **Optimize Images**: Replace SVG placeholders with optimized JPG/PNG images
2. **Add Analytics**: Google Analytics, Vercel Analytics, etc.
3. **SEO**: Update meta descriptions and add structured data

## Monitoring

After deployment, monitor your site with:

- **Vercel Analytics** (if using Vercel)
- **Google Analytics**
- **Google Search Console**
- **Lighthouse** for performance audits

## Troubleshooting

**Build Errors**:
- Check the build logs in your deployment platform
- Test locally with `npm run build`
- Ensure all dependencies are in `package.json`

**Images Not Loading**:
- Make sure images are in the `public` folder
- Check image paths are correct
- Verify image file extensions match the code

**Routing Issues**:
- Next.js uses file-based routing
- Ensure page files are in the correct `app` directory structure