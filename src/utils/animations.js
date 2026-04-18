import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionTemplate, useMotionValue, useTransform } from 'framer-motion';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP animation configs and timelines
 */

export const animationConfigs = {
  fadeInUp: {
    duration: 0.8,
    opacity: 1,
    y: 0,
    ease: 'power2.out',
  },
  fadeInDown: {
    duration: 0.8,
    opacity: 1,
    y: 0,
    ease: 'power2.out',
  },
  scaleIn: {
    duration: 0.6,
    scale: 1,
    opacity: 1,
    ease: 'back.out',
  },
};

/**
 * Create a scroll-triggered timeline for a section
 */
export const createScrollRevealTimeline = (sectionRef) => {
  if (!sectionRef?.current) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: 'top 80%',
      end: 'top 50%',
      scrub: false,
      markers: false,
    },
  });

  const elements = sectionRef.current.querySelectorAll('.reveal-item');
  tl.staggerFrom(
    elements,
    0.6,
    {
      opacity: 0,
      y: 30,
      ease: 'power2.out',
    },
    0.1
  );

  return tl;
};

/**
 * Parallax effect hook for Framer Motion
 */
export const useParallax = (value, distance) => {
  return useTransform(value, [0, 1], [-distance, distance]);
};

/**
 * Create glow animation for hover effects
 */
export const glowAnimationVariants = {
  initial: {
    boxShadow: '0 0 0 rgba(0, 212, 255, 0)',
  },
  hover: {
    boxShadow: [
      '0 0 10px rgba(0, 212, 255, 0.3)',
      '0 0 20px rgba(0, 212, 255, 0.6)',
      '0 0 10px rgba(0, 212, 255, 0.3)',
    ],
    transition: {
      duration: 0.6,
      repeat: Infinity,
    },
  },
};

/**
 * Stagger animation for hero text
 */
export const heroTextVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: 'easeOut',
    },
  }),
};

/**
 * Pulse animation config
 */
export const pulseVariants = {
  initial: { opacity: 1 },
  animate: {
    opacity: [1, 0.5, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};
