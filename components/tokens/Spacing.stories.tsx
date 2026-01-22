import React from 'react';

export default {
  title: 'Tokens/Spacing',
  tags: ['tokens', 'critical'],
  parameters: {
    chromatic: { diffThreshold: 0 }
  }
};

const spacingMap: Record<number, string> = {
  1: 'w-1',
  2: 'w-2',
  3: 'w-3',
  4: 'w-4',
  6: 'w-6',
  8: 'w-8',
  10: 'w-10',
  12: 'w-12',
  16: 'w-16',
  20: 'w-20',
  24: 'w-24',
  32: 'w-32',
  40: 'w-40',
  48: 'w-48',
  64: 'w-64',
};

export const Scale = () => {
  return (
    <div className="p-8 bg-background-primary min-h-screen space-y-6">
      <h2 className="text-text-primary mb-8 font-bold uppercase tracking-widest text-sm">Spacing Scale</h2>
      {Object.entries(spacingMap).map(([key, twClass]) => (
        <div key={key} className="flex items-center gap-6 group">
          <div className="w-12 text-right">
            <span className="font-mono text-xs text-text-helper">{key}</span>
          </div>
          <div className={`bg-interactive-primary h-6 ${twClass} transition-all group-hover:opacity-80`} />
          <span className="font-mono text-[10px] text-text-secondary">{twClass}</span>
        </div>
      ))}
    </div>
  );
};