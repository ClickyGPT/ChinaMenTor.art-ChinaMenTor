import React, { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  muted?: boolean;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  role?: string;
  'aria-label'?: string;
}

/**
 * Standardized Card component following Carbon Design System principles.
 * Focuses on composability, consistent spacing, and clear hierarchy.
 */
const Card: React.FC<CardProps> = ({
  children,
  interactive = false,
  muted = false,
  padding = 'md',
  className,
  ...props
}) => {
  return (
    <div
      className={clsx(
        'border transition-colors duration-300 rounded-sm',
        'bg-background-primary text-text-primary',
        {
          'border-border-subtle': muted,
          'border-border-strong': !muted,
          'hover:border-interactive-primary cursor-pointer': interactive,
        },
        {
          'p-0': padding === 'none',
          'p-4': padding === 'sm',
          'p-8': padding === 'md',
          'p-10': padding === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;