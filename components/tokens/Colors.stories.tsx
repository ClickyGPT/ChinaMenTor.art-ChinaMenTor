import React from 'react';

export default {
  title: 'Tokens/Colors',
  tags: ['tokens', 'critical'],
  parameters: {
    chromatic: { diffThreshold: 0 }
  }
};

const ColorSwatch = ({ name, className }: { name: string; className: string }) => (
  <div className="flex items-center gap-4 mb-4 group">
    <div className={`h-12 w-12 rounded-sm border border-border-strong ${className}`} />
    <div className="flex flex-col">
      <span className="font-mono text-xs text-text-primary">{name}</span>
      <span className="font-mono text-[10px] text-text-helper uppercase">Tailwind: {className}</span>
    </div>
  </div>
);

export const Backgrounds = () => (
  <div className="p-8 bg-background-primary min-h-screen">
    <h2 className="text-text-primary mb-6 font-bold uppercase tracking-widest text-sm">Background Tokens</h2>
    <ColorSwatch name="background-primary" className="bg-background-primary" />
    <ColorSwatch name="background-secondary" className="bg-background-secondary" />
    <ColorSwatch name="background-tertiary" className="bg-background-tertiary" />
    <ColorSwatch name="background-inverse" className="bg-background-inverse" />
  </div>
);

export const Text = () => (
  <div className="p-8 bg-background-primary min-h-screen">
    <h2 className="text-text-primary mb-6 font-bold uppercase tracking-widest text-sm">Text Tokens</h2>
    <div className="space-y-6">
      <p className="text-text-primary text-xl font-bold">Primary Text: High visibility content.</p>
      <p className="text-text-secondary text-lg">Secondary Text: Descriptive and supporting content.</p>
      <p className="text-text-helper text-base">Helper Text: Annotations and low-priority info.</p>
      <p className="text-text-disabled text-base italic">Disabled Text: Unavailable actions or states.</p>
      <div className="bg-background-inverse p-4 rounded-sm inline-block">
        <p className="text-text-inverse font-bold">Inverse Text: Dark on Light.</p>
      </div>
    </div>
  </div>
);

export const Interactive = () => (
  <div className="p-8 bg-background-primary min-h-screen">
    <h2 className="text-text-primary mb-6 font-bold uppercase tracking-widest text-sm">Interactive Tokens</h2>
    <ColorSwatch name="interactive-primary" className="bg-interactive-primary" />
    <ColorSwatch name="interactive-hover" className="bg-interactive-hover" />
    <ColorSwatch name="interactive-active" className="bg-interactive-active" />
  </div>
);

export const Borders = () => (
  <div className="p-8 bg-background-primary min-h-screen">
    <h2 className="text-text-primary mb-6 font-bold uppercase tracking-widest text-sm">Border Tokens</h2>
    <div className="space-y-4">
      <div className="p-4 border border-border-subtle bg-background-secondary text-text-secondary text-sm">Border Subtle</div>
      <div className="p-4 border border-border-strong bg-background-secondary text-text-secondary text-sm">Border Strong</div>
      <div className="p-4 border-2 border-interactive-primary bg-background-secondary text-interactive-primary text-sm">Border Interactive</div>
    </div>
  </div>
);