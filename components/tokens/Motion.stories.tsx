import React, { useState } from 'react';

export default {
  title: 'Tokens/Motion',
  tags: ['tokens', 'motion'],
  parameters: {
    chromatic: { diffThreshold: 0.5 }
  }
};

export const Transitions = () => {
  const [active, setActive] = useState(false);

  return (
    <div className="p-12 bg-background-primary min-h-screen space-y-16">
      <div className="space-y-6">
        <h2 className="text-text-primary font-bold uppercase tracking-widest text-sm">Productive Motion</h2>
        <p className="text-text-secondary text-sm max-w-md">Used for micro-interactions like buttons, toggles, and state changes. Fast and efficient.</p>
        <div className="flex items-center gap-12">
          <button
            onClick={() => setActive(!active)}
            className={`
              h-12 w-48 rounded-sm bg-interactive-primary text-background-primary font-bold uppercase tracking-widest text-xs
              transition-transform duration-fast ease-productive
              ${active ? 'translate-x-24' : ''}
            `}
          >
            Productive Easing
          </button>
          <span className="text-text-helper font-mono text-[10px]">duration-fast / ease-productive</span>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-text-primary font-bold uppercase tracking-widest text-sm">Expressive Motion</h2>
        <p className="text-text-secondary text-sm max-w-md">Used for large surface transitions, page entries, and branding moments. Fluid and impactful.</p>
        <div className="flex items-center gap-12">
          <button
            onClick={() => setActive(!active)}
            className={`
              h-12 w-48 rounded-sm border border-interactive-primary text-interactive-primary font-bold uppercase tracking-widest text-xs
              transition-all duration-slow ease-expressive
              ${active ? 'translate-x-24 opacity-50' : 'opacity-100'}
            `}
          >
            Expressive Easing
          </button>
          <span className="text-text-helper font-mono text-[10px]">duration-slow / ease-expressive</span>
        </div>
      </div>

      <div className="pt-8 border-t border-border-subtle">
        <Button onClick={() => setActive(!active)} variant="secondary" size="sm">Reset States</Button>
      </div>
    </div>
  );
};

// Supporting minimal Button import locally for story reset
const Button = ({ children, variant, size, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`px-4 py-2 border border-border-strong text-text-primary text-xs uppercase tracking-widest font-bold hover:bg-background-secondary transition-colors`}
  >
    {children}
  </button>
);