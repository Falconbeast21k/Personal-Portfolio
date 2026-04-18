# 🚀 Deployment Guide

This guide provides step-by-step instructions for deploying Lucky Kumar's portfolio to production on Vercel, Netlify, or GitHub Pages.

---

## 🎯 Pre-Deployment Checklist

Before deploying, verify the following:

- [ ] All sections render correctly in development (`npm run dev`)
- [ ] Navigation links work and scroll smoothly
- [ ] Contact form displays without errors
- [ ] Build completes successfully (`npm run build`)
- [ ] No console errors or warnings
- [ ] Responsive design works on mobile (DevTools device emulation)
- [ ] `.env.example` is configured with necessary variables
- [ ] Git repository is initialized and all files are committed

---

## ✅ Option 1: Deploy to Vercel (Recommended)

Vercel provides automatic deployments, excellent Vite integration, and zero-configuration setup.

### 1.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Sign up with GitHub, GitLab, or Bitbucket account (recommended)
4. Verify your email

### 1.2 Deploy Using Git

**Option A: Connect GitHub Repository**

1. Push your code to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```

2. On Vercel Dashboard, click "New Project"
3. Select your GitHub repository
4. Vercel auto-detects Vite settings
5. Click "Deploy"

**Option B: Using Vercel CLI**

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel --prod
   ```

3. Follow the prompts to link project and deploy

### 1.3 Configure Environment Variables

If using EmailJS:

1. Go to Vercel Dashboard → Project Settings → Environment Variables
2. Add these variables:
   ```
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   ```

3. Redeploy: `vercel --prod`

### 1.4 Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Click "Add"
3. Enter your domain name
4. Update DNS records according to Vercel's instructions
5. Wait for DNS propagation (5-48 hours)

### 1.5 Verify Deployment

Your portfolio is now live!

- Main URL: `your-portfolio.vercel.app`
- Custom domain: `your-domain.com`

Test:
- Navigate through all sections
- Test contact form
- Check mobile responsiveness
- Verify animations and glow effects

---

## ✅ Option 2: Deploy to Netlify

Netlify offers automatic deployments and continuous integration.

### 2.1 Build for Production

```bash
npm run build
```

### 2.2 Deploy Using Git

1. Push code to GitHub (same as Vercel)

2. Go to [netlify.com](https://netlify.com)

3. Click "Add new site" → "Connect to Git"

4. Select GitHub repository

5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

6. Click "Deploy site"

### 2.3 Deploy Using File Drag-Drop

1. Build locally:
   ```bash
   npm run build
   ```

2. Go to Netlify, drag and drop `dist/` folder

3. Site deploys immediately to temporary URL

### 2.4 Configure Environment Variables

1. Go to Site settings → Build & deploy → Environment
2. Add EmailJS variables (if needed)
3. Trigger redeploy

### 2.5 Custom Domain

Similar to Vercel: Site settings → Domain management → Add custom domain

---

## ✅ Option 3: Deploy to GitHub Pages

Static hosting directly from GitHub repository.

### 3.1 Update Vite Config

If deploying to `https://username.github.io/portfolio`:

Edit `vite.config.js`:
```javascript
export default {
  base: '/portfolio/',
  plugins: [react()],
}
```

For user/organization site (`https://username.github.io`):
```javascript
export default {
  base: '/',
  plugins: [react()],
}
```

### 3.2 Build for Production

```bash
npm run build
```

### 3.3 Deploy Using GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### 3.4 Enable GitHub Pages

1. Go to Repository Settings → Pages
2. Select "Deploy from a branch" or "GitHub Actions"
3. Branch: `gh-pages` or `main` (depending on workflow)
4. Save

Your site is now live at `https://username.github.io/portfolio`

---

## 🔒 Security Considerations

### API Keys Protection

**Never commit `.env.local` files!**

- `.gitignore` already includes `.env.local`
- Only commit `.env.example`
- Add real keys in deployment platform's environment settings

### CORS & API Endpoints

If using EmailJS, it handles CORS automatically. For custom APIs:

1. Use backend proxy to avoid exposing API keys
2. Implement server-side validation
3. Use HTTPS only

### Content Security Policy (CSP)

Add CSP headers in `vite.config.js`:

```javascript
export default {
  server: {
    middlewareMode: true,
    headers: {
      'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
    },
  },
}
```

---

## 🚀 Post-Deployment Verification

### Performance Check

1. Run Lighthouse audit (Chrome DevTools → Lighthouse)
   - Target scores: 80+ all categories
   - If <80, optimize images, bundle size

2. Check Core Web Vitals:
   ```bash
   npm install -g web-vitals
   ```

3. Monitor with PageSpeed Insights:
   - Go to [pagespeed.web.dev](https://pagespeed.web.dev)
   - Enter your deployed URL
   - Review recommendations

### Functional Testing

- [ ] Hero section loads with animations
- [ ] Navigation links work (scroll to correct section)
- [ ] Contact form submits (check email inbox if EmailJS enabled)
- [ ] Mobile menu opens/closes (test on mobile device)
- [ ] All project links navigate correctly
- [ ] Social media buttons open in new tabs
- [ ] Grid overlay and scanlines visible
- [ ] Dark theme applies correctly

### Browser Testing

Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Chrome (Android)
- Mobile Safari (iOS)

---

## 🔄 Continuous Deployment (CI/CD)

After initial deployment, every `git push` to `main` automatically redeploys:

### Vercel
- Auto-deploys on push to connected branch
- Preview URLs for pull requests
- Automatic rollback capability

### Netlify
- Auto-deploys on push
- Branch deploys for testing
- Rollback to previous deploys

### GitHub Pages
- Runs GitHub Actions workflow
- Builds and deploys automatically
- No manual deployment needed

---

## 🔧 Troubleshooting

### Build Fails on Deployment

**Issue**: Build succeeds locally but fails on deployment platform

**Solutions**:
1. Check Node.js version matches (18+ recommended)
2. Verify `.gitignore` doesn't exclude needed files
3. Check for missing environment variables
4. Clear build cache and redeploy

### Styling Issues After Deployment

**Issue**: Tailwind styles not applied in production

**Solutions**:
1. Check `tailwind.config.js` content paths are correct
2. Run `npm run build` locally to verify
3. Clear deployment cache and redeploy

### Contact Form Not Working

**Issue**: Form submission fails in production

**Solutions**:
1. Verify EmailJS credentials in environment variables
2. Check EmailJS account is active
3. Verify service ID and template ID are correct
4. Check browser console for errors
5. Test with mock submission first

### CORS or Mixed Content Errors

**Issue**: Resources blocked due to CORS or protocol mismatch

**Solutions**:
1. Use HTTPS everywhere (deployment platform should default to this)
2. Configure CORS headers on API endpoints
3. Use proxy service for external APIs
4. Check Content Security Policy headers

---

## 📊 Monitoring & Analytics

### Basic Monitoring

Vercel/Netlify provide:
- Deployment history
- Build logs
- Performance metrics
- Error tracking

### Enhanced Analytics

Consider adding:

**Google Analytics**:
```bash
npm install react-ga4
```

**Sentry Error Tracking**:
```bash
npm install @sentry/react
```

**Hotjar Heatmaps**:
```bash
npm install @hotjar/browser
```

---

## 🔄 Updating Deployed Site

To update your deployed portfolio:

1. Make changes locally
2. Test with `npm run dev`
3. Commit and push:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push origin main
   ```
4. Deployment platform automatically redeploys
5. Changes live within 1-2 minutes

---

## 📞 Support

**Deployment Issues?**

- Vercel Support: [vercel.com/support](https://vercel.com/support)
- Netlify Support: [netlify.com/support](https://netlify.com/support)
- GitHub Pages Docs: [pages.github.com](https://pages.github.com)

---

**Status**: ✅ Ready for Production  
**Last Updated**: April 2026
