/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Surface hierarchy (from design system)
        'background': '#131313',
        'surface': '#131313',
        'surface-dim': '#131313',
        'surface-bright': '#3a3939',
        'surface-container-lowest': '#0e0e0e',
        'surface-container-low': '#1c1b1b',
        'surface-container': '#201f1f',
        'surface-container-high': '#2a2a2a',
        'surface-container-highest': '#353534',
        'surface-variant': '#353534',
        'surface-tint': '#3cd7ff',
        
        // Text colors
        'on-surface': '#e5e2e1',
        'on-surface-variant': '#bbc9cf',
        'on-background': '#e5e2e1',
        'inverse-on-surface': '#313030',
        'inverse-surface': '#e5e2e1',
        
        // Primary (cyan) - hero accent
        'primary': '#a8e8ff',
        'primary-fixed': '#b4ebff',
        'primary-fixed-dim': '#3cd7ff',
        'primary-container': '#00d4ff',
        'on-primary': '#003642',
        'on-primary-fixed': '#001f27',
        'on-primary-fixed-variant': '#004e5f',
        'on-primary-container': '#00586b',
        'inverse-primary': '#00677e',
        
        // Tertiary (green) - accent
        'tertiary': '#90f58c',
        'tertiary-fixed': '#94f990',
        'tertiary-fixed-dim': '#78dc77',
        'tertiary-container': '#74d873',
        'on-tertiary': '#00390a',
        'on-tertiary-fixed': '#002204',
        'on-tertiary-fixed-variant': '#005313',
        'on-tertiary-container': '#005d17',
        
        // Secondary
        'secondary': '#c3c6cf',
        'secondary-fixed': '#dfe2eb',
        'secondary-fixed-dim': '#c3c6cf',
        'secondary-container': '#454950',
        'on-secondary': '#2d3137',
        'on-secondary-fixed': '#181c22',
        'on-secondary-fixed-variant': '#43474e',
        'on-secondary-container': '#b5b8c1',
        
        // Error
        'error': '#ffb4ab',
        'error-container': '#93000a',
        'on-error': '#690005',
        'on-error-container': '#ffdad6',
        
        // Outlines
        'outline': '#859398',
        'outline-variant': '#3c494e',
      },
      fontFamily: {
        'headline': ['Space Grotesk', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'label': ['Space Grotesk', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'DEFAULT': '0rem',
        'lg': '0rem',
        'xl': '0rem',
        'full': '0rem', // Sharp edges only
      },
      animation: {
        'scan': 'scan 2s linear infinite',
        'glitch': 'glitch 0.2s linear infinite',
        'radar-sweep': 'radarSweep 10s linear infinite',
        'radar-pulse': 'radarPulse 2s ease-out infinite',
        'blip': 'blip 1.5s ease-in-out infinite',
        'concentric': 'concentricPulse 3s ease-in-out infinite',
        'target-lock': 'targetLock 1.2s ease-in-out infinite',
        'signal-wave': 'signalWave 4s ease-in-out infinite',
        'grid-pulse': 'gridPulse 3s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'radar-line': 'radarLine 3s linear infinite',
        'ping-radar': 'pingRadar 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        scan: {
          '0%': { top: '-10%' },
          '100%': { top: '110%' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        'radarSweep': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'radarPulse': {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '50%': { opacity: '0.7' },
          '100%': { transform: 'scale(1.2)', opacity: '0' },
        },
        'blip': {
          '0%': { transform: 'scale(0.5)', opacity: '1' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
        'concentricPulse': {
          '0%': { transform: 'scale(0.9)', opacity: '0.5' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1.1)', opacity: '0.5' },
        },
        'targetLock': {
          '0%': { transform: 'scale(0.8) rotate(0deg)', opacity: '0.5' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1.2) rotate(360deg)', opacity: '0.5' },
        },
        'signalWave': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0' },
        },
        'gridPulse': {
          '0%': { opacity: '0.3' },
          '50%': { opacity: '0.8' },
          '100%': { opacity: '0.3' },
        },
        'fadeInUp': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulseGlow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 10px rgba(168, 232, 255, 0.5)' },
          '50%': { opacity: '0.5', boxShadow: '0 0 20px rgba(168, 232, 255, 0.8)' },
        },
        'radarLine': {
          '0%': { transform: 'scaleY(0)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scaleY(1)', opacity: '0' },
        },
        'pingRadar': {
          '0%': { transform: 'scale(0.9)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
      spacing: {
        'gutter': '1.5rem',
      },
      backdropBlur: {
        'frosted': '20px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
