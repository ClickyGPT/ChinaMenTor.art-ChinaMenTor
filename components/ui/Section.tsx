import React, { ReactNode } from 'react';
import clsx from 'clsx';

interface SectionProps {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  id?: string;
}

/**
 * Layout Section component following Carbon Design System rhythm rules.
 * Spacing is managed at the section level to ensure a consistent vertical rhythm.
 */
const Section: React.FC<SectionProps> = ({
  children,
  size = 'md',
  className,
  id,
}) => {
  return (
    <section
      id={id}
      className={clsx(
        {
          'py-8 md:py-12': size === 'sm',
          'py-16 md:py-24': size === 'md',
          'py-24 md:py-32': size === 'lg',
          'py-32 md:py-48': size === 'xl',
        },
        className
      )}
    >
      {children}
    </section>
  );
};

export default Section;