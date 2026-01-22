import React from 'react';
import Section from './Section';

export default {
  title: 'UI/Section',
  component: Section,
  tags: ['docs', 'safe'],
};

const ContentPlaceholder = ({ label }: { label: string }) => (
  <div className="w-full h-24 border border-dashed border-border-strong flex items-center justify-center text-text-helper uppercase tracking-widest text-xs font-mono">
    {label} Content
  </div>
);

export const SpacingScales = () => (
  <div className="bg-background-secondary">
    <Section size="sm" className="bg-background-primary border-b border-border-subtle">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-text-primary mb-4 font-bold">Small Section (py-8/12)</h2>
        <ContentPlaceholder label="Small" />
      </div>
    </Section>
    <Section size="md" className="bg-background-primary border-b border-border-subtle">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-text-primary mb-4 font-bold">Medium Section (py-16/24)</h2>
        <ContentPlaceholder label="Medium" />
      </div>
    </Section>
    <Section size="lg" className="bg-background-primary border-b border-border-subtle">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-text-primary mb-4 font-bold">Large Section (py-24/32)</h2>
        <ContentPlaceholder label="Large" />
      </div>
    </Section>
    <Section size="xl" className="bg-background-primary">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-text-primary mb-4 font-bold">XL Section (py-32/48)</h2>
        <ContentPlaceholder label="XL" />
      </div>
    </Section>
  </div>
);