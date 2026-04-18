import React from 'react';
import { motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { Button } from '../components/Button';
import { heroTextVariants } from '../utils/animations';

/**
 * Hero Section - Main entry point
 */
export function HeroSection() {
  return (
    <motion.section
      id="hero"
      className="min-h-screen bg-surface flex items-center justify-center py-8 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="w-full px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8 lg:space-y-10"
          >
            {/* Coordinate Label */}
            <div className="font-mono text-sm text-outline-variant uppercase tracking-wider">
              &gt; SYSTEM INITIALIZED // {portfolio.tagline_coordinates}
            </div>

            {/* Title */}
            <motion.div 
              className="hero-title"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-headline font-bold bg-gradient-to-r from-on-surface via-primary to-tertiary-fixed bg-clip-text text-transparent leading-[1.1] tracking-tighter animate-pulse">
                {portfolio.name}
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div
              className="hero-subtitle"
              custom={1}
              variants={heroTextVariants}
              initial="hidden"
              animate="visible"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-headline bg-gradient-to-r from-primary to-tertiary-fixed bg-clip-text text-transparent glow-text leading-tight">
                {portfolio.title}
              </h2>
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="hero-tagline text-xl sm:text-2xl bg-gradient-to-r from-on-surface-variant to-primary bg-clip-text text-transparent max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              {portfolio.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="hero-cta flex gap-4 pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() =>
                    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Get in Touch
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button variant="secondary" size="lg">
                  View Work
                </Button>
              </motion.div>
            </motion.div>

            {/* Status */}
            <motion.div
              className="font-mono text-sm pt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <span className="text-tertiary-fixed animate-pulse">●</span>
              <span className="ml-2 text-on-surface-variant">
                STATUS: AVAILABLE FOR WORK
              </span>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:flex items-center justify-center"
          >
            <motion.div 
              className="relative w-96 h-96"
              animate={{ 
                scale: [1, 1.02, 1],
                y: [0, -10, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Outer glowing border */}
              <motion.div
                className="absolute inset-0 border-2 border-primary-fixed-dim"
                animate={{ 
                  boxShadow: [
                    '0 0 30px rgba(168, 232, 255, 0.6)',
                    '0 0 60px rgba(168, 232, 255, 0.9)',
                    '0 0 30px rgba(168, 232, 255, 0.6)'
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              {/* Animated darker gradient border */}
              <motion.div
                className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-primary-fixed via-tertiary-fixed to-primary bg-clip-border opacity-50"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              
              {/* Image placeholder */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <img 
                  src="/profile.png" 
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onLoad={(e) => {
                    const placeholder = document.getElementById('image-placeholder');
                    if (placeholder) placeholder.style.display = 'none';
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                {/* Placeholder when image not loaded */}
                <div 
                  className="absolute inset-0 bg-gradient-to-br from-surface-container to-surface-container-low flex items-center justify-center text-on-surface-variant font-mono text-sm"
                  id="image-placeholder"
                >
                  <span>Profile Photo</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
