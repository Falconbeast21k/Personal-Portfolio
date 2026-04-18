import { useEffect, useRef } from 'react';

/**
 * Custom hook for scroll reveal animations
 * Elements with .reveal class fade in when scrolled into view
 */
export function useScrollReveal() {
  const elementsRef = useRef([]);

  useEffect(() => {
    // Get all elements with 'reveal' class
    const reveals = document.querySelectorAll('.reveal');
    elementsRef.current = Array.from(reveals);

    const revealOnScroll = () => {
      for (let i = 0; i < elementsRef.current.length; i++) {
        const element = elementsRef.current[i];
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
          element.classList.add('active');
        }
      }
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    return () => {
      window.removeEventListener('scroll', revealOnScroll);
    };
  }, []);
}
