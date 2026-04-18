import React, { useEffect } from 'react';
import { Navigation } from './Navigation';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Main layout wrapper with global effects
 */
export function Layout({ children }) {
  useScrollReveal();

  useEffect(() => {
    // Prevent layout shift on body
    document.body.style.overflow = 'auto';
  }, []);

  return (
    <>
      {/* Background Effects */}
      <div className="radar-bg"></div>
      <div className="grid-overlay"></div>
      <div className="scanline"></div>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10 pt-20">
        {children}
      </main>
    </>
  );
}
