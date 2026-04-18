import React from 'react';
import { cn } from '../utils/helpers';

/**
 * Reusable Card component with corner accents
 */
export function Card({
  children,
  className = '',
  withAccent = true,
  withHover = true,
  variant = 'default',
}) {
  const baseClasses =
    'relative p-6 bg-surface-container border border-outline-variant transition-all duration-300';

  const variants = {
    default: 'hover:bg-surface-container-high hover:border-primary',
    elevated: 'bg-surface-container-high shadow-lg border-primary',
    minimal: 'border-none bg-transparent',
  };

  return (
    <div
      className={cn(
        baseClasses,
        variants[variant],
        withHover && 'cursor-default',
        className
      )}
    >
      {withAccent && (
        <>
          <div className="absolute top-0 left-0 w-2 h-3 border-t-2 border-l-2 border-primary"></div>
          <div className="absolute bottom-0 right-0 w-2 h-3 border-b-2 border-r-2 border-primary"></div>
        </>
      )}
      {children}
    </div>
  );
}
