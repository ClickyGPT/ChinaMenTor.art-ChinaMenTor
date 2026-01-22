import React from 'react';

export default {
  title: 'Tokens/Typography',
  tags: ['tokens', 'critical'],
  parameters: {
    chromatic: { diffThreshold: 0 }
  }
};

export const Scale = () => (
  <div className="p-8 bg-background-primary min-h-screen space-y-12">
    <div>
      <h2 className="text-text-helper mb-6 font-mono text-[10px] uppercase tracking-[0.2em] border-b border-border-subtle pb-2">Font Families</h2>
      <p className="font-sans text-text-primary text-2xl">Inter (Sans-Serif) - ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 1234567890</p>
    </div>

    <div className="space-y-8">
      <h2 className="text-text-helper mb-6 font-mono text-[10px] uppercase tracking-[0.2em] border-b border-border-subtle pb-2">Size & Weight Scale</h2>
      
      <div className="space-y-2">
        <span className="text-text-helper text-[10px] font-mono">text-xs / font-normal</span>
        <p className="text-xs text-text-primary">Caption Text: The quick brown fox jumps over the lazy dog.</p>
      </div>

      <div className="space-y-2">
        <span className="text-text-helper text-[10px] font-mono">text-sm / font-normal</span>
        <p className="text-sm text-text-primary">Small Body: The quick brown fox jumps over the lazy dog.</p>
      </div>

      <div className="space-y-2">
        <span className="text-text-helper text-[10px] font-mono">text-base / font-normal</span>
        <p className="text-base text-text-primary">Base Body: The quick brown fox jumps over the lazy dog.</p>
      </div>

      <div className="space-y-2">
        <span className="text-text-helper text-[10px] font-mono">text-lg / font-semibold</span>
        <p className="text-lg text-text-primary font-semibold">Subheading: The quick brown fox jumps over the lazy dog.</p>
      </div>

      <div className="space-y-2">
        <span className="text-text-helper text-[10px] font-mono">text-2xl / font-bold</span>
        <p className="text-2xl text-text-primary font-bold uppercase tracking-tight">Small Heading: The quick brown fox jumps over the lazy dog.</p>
      </div>

      <div className="space-y-2">
        <span className="text-text-helper text-[10px] font-mono">text-4xl / font-extrabold</span>
        <p className="text-4xl text-text-primary font-extrabold uppercase tracking-tighter">Large Heading: The quick brown fox jumps over the lazy dog.</p>
      </div>

      <div className="space-y-2">
        <span className="text-text-helper text-[10px] font-mono">text-6xl+ / font-black</span>
        <p className="text-6xl md:text-8xl text-text-primary font-black uppercase tracking-tighter leading-none">Hero Title</p>
      </div>
    </div>
  </div>
);