# ⚡ Quick Start: Deploy to Vercel

Deploy Lucky Kumar's portfolio in less than 5 minutes using Vercel's one-click deployment.

---

## 🚀 Option 1: Deploy with Vercel CLI (Fastest)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Deploy
```bash
cd portfolio
vercel --prod
```

Follow the prompts:
- Link existing project? → **No** (first deployment)
- Set project name → `lucky-kumar-portfolio` (or your choice)
- Scope → Your Vercel account
- Auto-detect settings? → **Yes**

**Your site is now live!** 🎉

**URL Format**: `https://[project-name].vercel.app`

---

## 🚀 Option 2: Deploy via GitHub (Recommended for Future Updates)

### Step 1: Create GitHub Repository

```bash
cd portfolio

# Initialize git (if not done)
git init
git add .
git commit -m "Initial commit: Lucky Kumar portfolio"

# Create new repository on github.com → New Repository
# Name: portfolio
# Description: Production-ready React portfolio with Framer Motion

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com/new)
2. Click "Import Project"
3. Select "Import Git Repository"
4. Paste: `https://github.com/YOUR_USERNAME/portfolio.git`
5. Click "Continue"
6. **Framework**: Auto-detects Vite ✓
7. **Root Directory**: `./`
8. **Build Command**: `npm run build` ✓
9. **Output Directory**: `dist` ✓
10. Click "Deploy"

**Your site is now live!** 🎉

**Future updates**: Just `git push` and Vercel auto-deploys!

---

## 📧 Setup EmailJS (Optional - for Contact Form)

To make the contact form send real emails:

### Step 1: Create EmailJS Account
1. Go to [emailjs.com](https://www.emailjs.com/)
2. Sign up (free plan included)

### Step 2: Get Credentials
1. Dashboard → Services → "Add Service"
   - Choose: Email (Gmail, Outlook, etc.)
   - Complete setup steps
   - **Copy Service ID** (format: `service_xxxxx`)

2. Dashboard → Email Templates → "Create Template"
   - Design your email template
   - **Copy Template ID** (format: `template_xxxxx`)

3. Dashboard → Account → General
   - **Copy Public Key** (format: `xxxxxxxxxxxxxxxx`)

### Step 3: Configure Environment Variables

**Local Development** (`.env.local`):
```bash
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
```

**Vercel Dashboard**:
1. Project → Settings → Environment Variables
2. Add three variables (same keys and values as above)
3. Save and redeploy

### Step 4: Test Contact Form
- Fill out contact form
- Click "Send Message"
- Check your email inbox (check spam folder too)
- Email should arrive within seconds!

---

## ✅ Post-Deployment Checklist

After deploying, verify everything works:

- [ ] Visit your deployed URL (e.g., `https://lucky-kumar-portfolio.vercel.app`)
- [ ] Navigation links work (scroll to each section)
- [ ] Hero animations play smoothly
- [ ] Contact form displays correctly
  - If EmailJS configured: send test email → check inbox
  - If not configured: should show success message
- [ ] Mobile responsiveness: test on phone or DevTools device emulation
- [ ] All 6 sections load without errors
- [ ] Dark theme visible with cyan/green accents
- [ ] Grid overlay and scanlines visible
- [ ] Radar animation plays (rotating gradient)

---

## 🔧 Custom Domain (Optional)

### Add Your Own Domain

1. **Buy domain** (GoDaddy, Namecheap, Google Domains, etc.)

2. **Connect to Vercel**:
   - Project → Settings → Domains
   - Click "Add"
   - Enter domain name
   - Vercel shows DNS instructions

3. **Update DNS Records**:
   - Follow Vercel's DNS configuration
   - Point domain to Vercel nameservers
   - Wait 5-48 hours for propagation

3. **Verify**:
   - After propagation, visit your domain
   - HTTPS auto-configured by Vercel

---

## 🔒 Environment Variables

### What NOT to Commit

❌ `.env.local` (local development)  
❌ `.env.production` (production secrets)  
✅ `.env.example` (template only)

The `.gitignore` file already blocks these from being committed.

### Why?

If you accidentally commit API keys to GitHub:
1. Anyone can see them in git history
2. Attackers can use them to send spam emails, drain credits, etc.
3. GitHub automatically alerts you with a warning

**Always use Vercel Dashboard for production secrets!**

---

## 📊 Build Output

After successful deployment:

```
✓ Next.js
✓ Preload route
✓ Generate static page
✓ Lambda invoked 198ms → output 42 kB
✓ Project Size: 152 kB (gzipped)
✓ Deployment complete
```

---

## 🐛 Troubleshooting

### "Build failed" on Vercel

**Solution**:
1. Check build logs in Vercel Dashboard
2. Verify Node.js version (18+ required)
3. Check for missing env variables
4. Run locally: `npm run build` (debug locally first)
5. Verify `.gitignore` doesn't exclude needed files

### Contact form not sending emails

**Solution**:
1. Did you set up EmailJS? (see section above)
2. Check Vercel env variables are set correctly
3. Verify template ID and service ID match EmailJS Dashboard
4. Check email spam folder
5. Check browser console for errors

### Styles not applied (dark theme missing)

**Solution**:
1. Clear browser cache (Cmd/Ctrl + Shift + Delete)
2. Hard refresh page (Cmd/Ctrl + Shift + R)
3. Check Vercel build logs for Tailwind errors
4. Verify `tailwind.config.js` in repo

---

## 📞 Need Help?

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **React Docs**: [react.dev](https://react.dev)
- **Tailwind CSS**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Framer Motion**: [framer.com/motion](https://framer.com/motion)

---

**Status**: Ready to deploy! 🚀  
**Estimated deployment time**: 2-5 minutes
