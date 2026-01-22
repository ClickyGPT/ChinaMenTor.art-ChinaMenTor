import React, { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

/**
 * Production-ready Carbon-compliant Button.
 * Aligned with IBM Carbon Design System principles.
 */
const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled,
  className,
  children,
  ...props
}) => {
  return (
    <button
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center font-semibold transition-all duration-200 uppercase tracking-wider',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary',
        'disabled:cursor-not-allowed disabled:opacity-50',
        fullWidth ? 'w-full' : '',

        // Variants
        {
          'bg-interactive-primary text-background-primary hover:bg-interactive-hover active:bg-interactive-active':
            variant === 'primary',

          'border border-border-strong text-text-primary hover:bg-background-secondary':
            variant === 'secondary',

          'text-interactive-primary hover:bg-background-secondary':
            variant === 'ghost',
        },

        // Sizes
        {
          'h-8 px-4 text-xs': size === 'sm',
          'h-12 px-6 text-sm': size === 'md',
          'h-14 px-10 text-base': size === 'lg',
        },

        className
      )}
      {...props}
    >
      <span className="flex items-center gap-2">{children}</span>
    </button>
  );
};

export default Button;