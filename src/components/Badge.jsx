import React from 'react';
import { cn } from '../utils/helpers';

/**
 * Badge component for skill tags and status indicators
 */
export function Badge({ children, variant = 'default', size = 'sm' }) {
  const baseClasses =
    'inline-block font-mono font-semibold border transition-all duration-200';

  const variants = {
    default:
      'bg-surface-container-high border-primary text-primary-fixed-dim hover:bg-surface-container-highest hover:glow-primary',
    success:
      'bg-tertiary-container border-tertiary text-on-tertiary-container hover:glow-tertiary',
    alert: 'bg-error-container border-error text-on-error hover:bg-error',
    status:
      'bg-transparent border-primary text-primary animate-pulse-glow hover:bg-primary-container',
  };

  const sizes = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
  };

  return (
    <span className={cn(baseClasses, variants[variant], sizes[size])}>
      {children}
    </span>
  );
}
