import React from 'react';
import { cn } from '../utils/helpers';

/**
 * Reusable Button component
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  ...props
}) {
  const baseClasses =
    'font-headline font-semibold transition-all duration-300 ease-out focus:outline-none';

  const variants = {
    primary:
      'bg-primary-container text-on-primary-fixed border-2 border-primary-container hover:glow-primary active:scale-95',
    secondary:
      'bg-surface-container-high border-2 border-outline-variant text-primary hover:border-primary active:scale-95',
    tertiary: 'text-primary border-b-2 border-primary hover:glow-text',
    ghost: 'text-on-surface hover:text-primary',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * Bracket button variant (special styling with brackets)
 */
export function BracketButton({ children, ...props }) {
  return (
    <Button variant="secondary" {...props}>
      <span className="bracket-left">{children}</span>
    </Button>
  );
}
