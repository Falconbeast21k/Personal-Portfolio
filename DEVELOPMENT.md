# 📚 Project Development Guide

Complete guide for maintaining and extending Lucky Kumar's portfolio.

---

## 🏗️ Project Architecture

### Directory Structure
```
portfolio/
├── src/
│   ├── components/
│   │   ├── Button.jsx              # Reusable button component
│   │   ├── Card.jsx                # Card with corner accents
│   │   ├── Badge.jsx               # Skill/status badges
│   │   ├── Navigation.jsx          # Header navigation
│   │   └── Layout.jsx              # Global layout wrapper
│   │
│   ├── sections/
│   │   ├── HeroSection.jsx         # Hero/intro section
│   │   ├── PersonnelDossier.jsx    # Profile & bio
│   │   ├── SystemSpecs.jsx         # Skills grid
│   │   ├── MissionLog.jsx          # Projects showcase
│   │   ├── SystemTimeline.jsx      # Experience timeline
│   │   └── CommunicationConsole.jsx # Contact form & footer
│   │
│   ├── hooks/
│   │   ├── useScrollReveal.js      # Scroll animations
│   │   └── useTheme.js             # Dark/light theme
│   │
│   ├── utils/
│   │   ├── animations.js           # Animation configs
│   │   ├── helpers.js              # Utility functions
│   │   └── cn.js                   # Classname utility
│   │
│   ├── data/
│   │   ├── portfolio.js            # Profile data
│   │   ├── skills.js               # Skill categories
│   │   ├── projects.js             # Project data
│   │   ├── experience.js           # Timeline entries
│   │   └── socials.js              # Social links
│   │
│   ├── assets/                     # Images, fonts, icons
│   ├── App.jsx                     # Main app
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
│
├── public/                         # Static files
├── dist/                           # Build output
├── package.json                    # Dependencies
├── vite.config.js                  # Vite config
├── tailwind.config.js              # Tailwind theme
├── postcss.config.js               # PostCSS config
├── .env.example                    # Env template
├── .gitignore                      # Git ignore rules
├── README.md                       # Project README
├── DEPLOYMENT.md                   # Deployment guide
└── QUICK_START_DEPLOY.md          # Quick start guide
```

---

## 🔧 Development Workflow

### Start Development Server
```bash
npm run dev
```
- Starts Vite dev server on `http://localhost:5174`
- Enables HMR (Hot Module Replacement)
- Auto-reloads on file changes

### Build for Production
```bash
npm run build
```
- Minifies and optimizes code
- Generates `dist/` folder
- Ready for deployment

### Preview Production Build
```bash
npm run preview
```
- Tests production build locally
- Helps catch build issues before deployment

### Run Linter
```bash
npm run lint
```
- Checks code quality
- Uses ESLint configuration

---

## 📝 Updating Portfolio Content

### Update Personal Info
**File**: `src/data/portfolio.js`

```javascript
const portfolio = {
  name: 'Lucky Kumar',
  title: 'Circuit Master & IoT Developer',
  // ... more fields
};
```

Edit these fields to update hero section, about page, etc.

### Update Skills
**File**: `src/data/skills.js`

```javascript
export const skillCategories = [
  {
    name: 'Hardware Design',
    items: [
      'PCB Design (KiCAD, Eagle)',
      'Circuit Analysis',
      // ... add more skills
    ]
  },
  // ... more categories
];

export const activeTechnologies = [
  'STM32', 'ARM', 'RTOS',
  // ... add more badges
];
```

### Update Projects
**File**: `src/data/projects.js`

```javascript
const projects = [
  {
    id: 1,
    title: 'Project Name',
    status: 'OPERATIONAL', // or 'ACTIVE', 'IN_DEVELOPMENT'
    description: 'Project description...',
    impact: 'Impact metrics...',
    tags: ['tag1', 'tag2'],
    technologies: ['Tech1', 'Tech2'],
    github: 'https://github.com/...',
    live: 'https://...'
  },
  // ... more projects
];
```

### Update Experience
**File**: `src/data/experience.js`

```javascript
const experience = [
  {
    type: 'work', // 'work', 'education', 'certification'
    company: 'Company Name',
    position: 'Job Title',
    period: '2024 - Present',
    highlights: [
      'Achievement 1',
      'Achievement 2',
      // ... more highlights
    ]
  },
  // ... more entries
];
```

### Update Social Links
**File**: `src/data/socials.js`

```javascript
const socials = [
  {
    platform: 'GitHub',
    icon: 'github',
    url: 'https://github.com/username',
    label: 'GitHub'
  },
  // ... more platforms
];
```

---

## 🎨 Customizing Design

### Change Colors
**File**: `tailwind.config.js`

```javascript
extend: {
  colors: {
    surface: '#131313',           // Background
    'primary': '#a8e8ff',         // Cyan
    'primary-container': '#00d4ff',
    'tertiary': '#90f58c',        // Green
    'on-surface': '#e5e2e1',      // Text
    // ... more colors
  },
}
```

### Modify Animations
**File**: `src/utils/animations.js` and `tailwind.config.js`

```javascript
// Add new animation to Tailwind
animation: {
  'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
  'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
}
```

### Update Typography
**File**: `tailwind.config.js`

```javascript
fontFamily: {
  'display': ['Space Grotesk', 'sans-serif'],
  'body': ['Inter', 'sans-serif'],
  'mono': ['JetBrains Mono', 'monospace'],
}
```

---

## 🔌 Component Usage

### Button Component
```jsx
import Button from '@/components/Button';

<Button 
  variant="primary"        // primary, secondary, tertiary, ghost
  onClick={handleClick}
  disabled={false}
>
  Click Me
</Button>
```

### Card Component
```jsx
import Card from '@/components/Card';

<Card 
  hasCornerAccents={true}
  variant="default"        // default, elevated, minimal
  className="p-6"
>
  Card content here
</Card>
```

### Badge Component
```jsx
import Badge from '@/components/Badge';

<Badge 
  variant="default"        // default, success, alert, status
  isActive={true}
>
  STM32
</Badge>
```

---

## 🎯 Scroll Animations

Use the `reveal` class to trigger scroll animations:

```jsx
<h2 className="reveal">This will fade in on scroll</h2>
```

The `useScrollReveal` hook watches for `.reveal` elements entering the viewport and adds `.active` class, triggering the fade-in-up animation.

---

## 📧 Email Integration (EmailJS)

### Initial Setup
```bash
npm install @emailjs/browser
```

### Configuration
**File**: `src/sections/CommunicationConsole.jsx`

```javascript
import emailjs from '@emailjs/browser';

emailjs.init('YOUR_PUBLIC_KEY');

// In handleSubmit:
emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  templateParams
);
```

### Environment Variables
Create `.env.local`:
```
VITE_EMAILJS_PUBLIC_KEY=xxx
VITE_EMAILJS_SERVICE_ID=xxx
VITE_EMAILJS_TEMPLATE_ID=xxx
```

---

## 🚀 Performance Optimization

### Image Optimization
- Use WebP format for images
- Compress with tools like TinyPNG
- Consider lazy loading for non-critical images

### Bundle Analysis
```bash
npm install -D vite-plugin-visualizer
```

Then check `dist/` size after build.

### Remove Unused Styles
Tailwind automatically purges unused CSS. Keep `.jsx` files in:
- `src/components/**/*.jsx`
- `src/sections/**/*.jsx`
- `src/data/**/*.js`

### GPU Acceleration
GSAP animations use `transform: translate3d()` for GPU acceleration automatically.

---

## 🔍 Debugging

### Enable Debug Logging
Add to `App.jsx`:
```javascript
if (import.meta.env.DEV) {
  console.log('Development mode active');
}
```

### React DevTools
1. Install React Developer Tools browser extension
2. Open DevTools (F12)
3. Go to React tab
4. Inspect components, check props and state

### Network Issues
1. Open DevTools → Network tab
2. Check for 404 errors or failed requests
3. Verify CORS if calling external APIs

---

## 📦 Dependency Management

### Check Outdated Packages
```bash
npm outdated
```

### Update Packages
```bash
# Safe: patch updates (1.2.3 → 1.2.4)
npm update

# Feature: minor updates (1.2.3 → 1.3.0)
npm install package@latest

# Breaking: major updates (1.2.3 → 2.0.0)
npm install package@major
```

### View Installed Packages
```bash
npm list
```

### Security Audit
```bash
npm audit
npm audit fix  # Auto-fix vulnerabilities
```

---

## 🧪 Testing & QA

### Manual Testing Checklist

**Functionality**:
- [ ] All navigation links work
- [ ] Contact form submits (with EmailJS)
- [ ] All sections render without errors
- [ ] Animations play smoothly
- [ ] No console errors (F12 → Console)

**Responsive Design**:
- [ ] Desktop (1920px, 1280px)
- [ ] Tablet (768px)
- [ ] Mobile (375px, 360px)
- [ ] Touch interactions on mobile

**Performance**:
- [ ] Page loads in < 3 seconds
- [ ] Smooth scrolling (60fps)
- [ ] No layout shifts (CLS = 0)
- [ ] Lighthouse score > 80

**Cross-Browser**:
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile browsers

---

## 📚 Resources

### Documentation
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://framer.com/motion)
- [GSAP Docs](https://greensock.com/docs/)

### Tools
- [VS Code](https://code.visualstudio.com)
- [Vercel Dashboard](https://vercel.com/dashboard)
- [GitHub](https://github.com)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

---

## 🔒 Git & Version Control

### Basic Git Workflow
```bash
# Make changes
git add .
git commit -m "Describe changes"
git push origin main

# Pull updates
git pull origin main
```

### Branch Strategy
```bash
# Create feature branch
git checkout -b feature/new-section

# Work on feature
git add .
git commit -m "Add new section"

# Create pull request on GitHub
# After review, merge to main
git checkout main
git pull
```

---

## 📞 Support & Maintenance

### Monitoring
- Set up [Sentry](https://sentry.io) for error tracking
- Add [Google Analytics](https://analytics.google.com) for traffic monitoring
- Use Vercel Analytics for performance metrics

### Regular Maintenance
- Update dependencies monthly
- Check for security vulnerabilities: `npm audit`
- Monitor Lighthouse scores
- Review and fix broken links

---

**Last Updated**: April 2026  
**Version**: 1.0.0  
**Status**: Production Ready
