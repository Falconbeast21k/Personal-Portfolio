/**
 * Classname utility - simple alternative to clsx
 */
export function cn(...classes) {
  return classes
    .flat()
    .filter(Boolean)
    .join(' ');
}

/**
 * Format date for display
 */
export function formatDate(dateString) {
  if (!dateString || dateString === 'present') return 'Present';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

/**
 * Scroll to element smoothly
 */
export function scrollToElement(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Debounce function for scroll/resize events
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
