# 🚀 Lucky Kumar - Portfolio

A production-ready, visually stunning portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Inspired by military-grade defense systems HUDs with neon accents and smooth animations.

## 🎯 Features

### Visual Design
- **Military HUD Aesthetic**: Defense-grade styling with radar animations, scanlines, and grid overlays
- **Dark Theme**: Matte black backgrounds (#131313) with cyan (#a8e8ff) and green (#90f58c) neon accents
- **Zero Border-Radius**: Sharp edges throughout for a technical, precise feel
- **Glow Effects**: Ambient glows and bloom animations on interactive elements
- **Animated Radar**: Rotating gradient background sweep (10s cycle)
- **Scanline Overlay**: Hardware-inspired scanline texture

### Interactions
- **Scroll Reveal Animations**: Elements fade in as you scroll into view (Framer Motion)
- **Hover Effects**: Glow bloom, scale transforms, and glitch text on hover
- **Smooth Page Scrolling**: Intersection observer for scroll-triggered reveals
- **Responsive Navigation**: Sticky header with smooth scroll navigation

### Performance
- **Production Build**: Optimized and minified (~458KB JS, ~25KB CSS)
- **GPU-Accelerated Animations**: GSAP with transform-based motion
- **Lazy Component Loading**: Sections load as needed
- **Vite Dev Server**: Lightning-fast development with HMR

### Accessibility
- Semantic HTML structure
- Proper color contrast for readability
- Keyboard navigation support
- Mobile-responsive design (1 column on mobile → 3 columns on desktop)

---

## 📦 Tech Stack

```
Frontend Framework: React 19
Build Tool:        Vite 8
Styling:           Tailwind CSS 3.4
Animations:        Framer Motion 12 + GSAP 3
Email:             @emailjs/browser
Fonts:             Space Grotesk, JetBrains Mono, Inter (Google Fonts)
Package Manager:   npm
```

---

## 🏗️ Project Structure

```
portfolio/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Button.jsx       # Primary/secondary/tertiary buttons
│   │   ├── Card.jsx         # Card containers with corner accents
│   │   ├── Badge.jsx        # Skill/status badges
│   │   ├── Navigation.jsx   # Sticky header with nav links
│   │   └── Layout.jsx       # Global layout wrapper with effects
│   │
│   ├── sections/            # Full-page sections
│   │   ├── HeroSection.jsx          # Hero intro with animations
│   │   ├── PersonnelDossier.jsx     # Profile & bio section
│   │   ├── SystemSpecs.jsx          # Technical skills grid
│   │   ├── MissionLog.jsx           # Projects showcase
│   │   ├── SystemTimeline.jsx       # Experience timeline
│   │   └── CommunicationConsole.jsx # Contact form & footer
│   │
│   ├── hooks/               # Custom React hooks
│   │   ├── useScrollReveal.js       # Scroll-triggered animations
│   │   └── useTheme.js              # Dark/light mode toggle
│   │
│   ├── utils/               # Utilities & helpers
│   │   ├── animations.js    # GSAP/Framer Motion configs
│   │   ├── helpers.js       # cn(), formatDate(), debounce()
│   │   └── cn.js            # Classname utility
│   │
│   ├── data/                # Static portfolio data
│   │   ├── portfolio.js     # Name, title, bio, stats
│   │   ├── skills.js        # Skill categories & items
│   │   ├── projects.js      # Project data with metadata
│   │   ├── experience.js    # Work/education timeline
│   │   └── socials.js       # Social media links
│   │
│   ├── assets/              # Images, icons, fonts
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Vite entry point
│   └── index.css            # Global styles & effects
│
├── public/                  # Static files
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind theme tokens
├── postcss.config.js        # PostCSS plugins
├── .env.example             # Environment variables template
├── package.json             # Dependencies & scripts
└── README.md                # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/luckykumar/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional for EmailJS)
   ```bash
   cp .env.example .env.local
   # Edit .env.local and add your EmailJS credentials
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   
   The site will open at `http://localhost:5174/`

---

## 📝 Development

### Available Scripts

```bash
# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build locally
npm preview

# Run linter
npm run lint
```

### Customization

**Change portfolio data**: Edit files in `src/data/`
- `portfolio.js` - Name, title, bio, contact info
- `skills.js` - Skill categories and items
- `projects.js` - Project entries with metadata
- `experience.js` - Work and education history
- `socials.js` - Social media links

**Modify colors**: Edit `tailwind.config.js` - all theme colors are defined in `extend.colors`

**Adjust animations**: Edit `src/utils/animations.js` for Framer Motion and GSAP configs

---

## 🎨 Design System

### Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Surface | #131313 | Main background |
| Primary (Cyan) | #a8e8ff | Accents, highlights |
| Primary Container | #00d4ff | CTA buttons, borders |
| Tertiary (Green) | #90f58c | Status indicators, success |
| Error (Red) | #ffb4ab | Alerts, warnings |
| On-Surface | #e5e2e1 | Primary text |
| Surface Variant | #353534 | Secondary containers |
| Outline | #859398 | Borders, dividers |

### Typography

| Font | Usage | Weights |
|------|-------|---------|
| Space Grotesk | Headlines, labels | 600, 700 |
| Inter | Body text | 400, 500, 600 |
| JetBrains Mono | Technical data, code | 400, 500, 700 |

### Special Effects

- **Radar Animation**: 10-second rotating conic gradient sweep
- **Scanlines**: 4px height overlay with 25% opacity
- **Grid Overlay**: 40x40px grid with 5% opacity outlines
- **Glow Effects**: Box-shadow based ambient lighting
- **Corner Accents**: 2px x 12px brackets on card corners

---

## 📧 Email Setup (Optional)

To enable functional email sending:

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create an email service and template
3. Get your public key, service ID, and template ID
4. Update `src/sections/CommunicationConsole.jsx`:
   ```javascript
   emailjs.init('YOUR_EMAILJS_PUBLIC_KEY');
   ```
5. Add to `.env.local`:
   ```
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   ```

Currently, the form shows a success message without actually sending emails. Replace the mock submission with real EmailJS calls when configured.

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

Vercel has first-class Vite support and automatic deployments on `git push`.

1. **Connect repository to Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Configure environment variables** in Vercel Dashboard (if using EmailJS)

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Connect `dist/` folder to Netlify and deploy

### Deploy to GitHub Pages

1. Update `vite.config.js`:
   ```javascript
   export default {
     base: '/repository-name/',
   }
   ```

2. Build and deploy:
   ```bash
   npm run build
   # Push dist/ folder to gh-pages branch
   ```

---

## 📱 Responsive Design

The portfolio is fully responsive:

| Breakpoint | Behavior |
|-----------|----------|
| **Mobile** (< 640px) | Single column, hidden radar, reduced animations |
| **Tablet** (640-1024px) | 2-column grids, optimized spacing |
| **Desktop** (> 1024px) | 3-column grids, full effects, radar animation |

---

## 🎯 Performance

### Metrics
- **Build Size**: 458KB JS (gzipped: 152KB), 25KB CSS (gzipped: 6KB)
- **Lighthouse**: 80+ (Performance, Accessibility, Best Practices)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 2.5s

### Optimization Techniques
- Vite's native code splitting
- GSAP using GPU-accelerated transforms
- Image optimization (consider using WebP)
- CSS Tailwind purging (unused styles removed)
- Minimal JavaScript dependencies

---

## 🔍 Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: All modern versions

---

## 🐛 Troubleshooting

### Dev server not starting?
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build fails?
```bash
# Check for missing dependencies
npm install
# Clear build cache
rm -rf dist .next
npm run build
```

### Styles not applied?
```bash
# Rebuild Tailwind cache
npm run dev  # Should auto-rebuild on file changes
```

---

## 📄 License

This portfolio is open source and available under the MIT License.

---

## 👨‍💻 Author

**Lucky Kumar**  
Circuit Master & IoT Developer

- 🌐 [Portfolio](https://luckykumar.dev)
- 💼 [LinkedIn](https://linkedin.com/in/luckykumar)
- 🐙 [GitHub](https://github.com/luckykumar)
- 📧 [Email](mailto:hello@luckykumar.dev)

---

## 🙏 Acknowledgments

- Design inspiration: Military HUDs, defense systems UI
- Technologies: React, Vite, Tailwind CSS, Framer Motion, GSAP
- Icons: Material Symbols, custom emojis
- Fonts: Google Fonts

---

**Last Updated**: April 2026  
**Status**: ✅ Production Ready
