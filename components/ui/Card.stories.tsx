import React from 'react';
import Card from './Card';

export default {
  title: 'UI/Card',
  component: Card,
  tags: ['ui', 'review'],
};

export const Default = () => (
  <div className="p-8 bg-background-primary max-w-md">
    <Card>
      <h3 className="text-xl font-bold mb-4">Standard Card</h3>
      <p className="text-text-secondary">This is a standard content container following Carbon principles.</p>
    </Card>
  </div>
);

export const Interactive = () => (
  <div className="p-8 bg-background-primary max-w-md">
    <Card interactive>
      <h3 className="text-xl font-bold mb-4">Interactive Card</h3>
      <p className="text-text-secondary">Borders define state. Hover over this card to see the interaction.</p>
    </Card>
  </div>
);

export const Muted = () => (
  <div className="p-8 bg-background-primary max-w-md">
    <Card muted>
      <h3 className="text-xl font-bold mb-4">Muted Card</h3>
      <p className="text-text-secondary">Uses a subtle border for secondary content blocks.</p>
    </Card>
  </div>
);

export const Paddings = () => (
  <div className="flex flex-col gap-8 p-8 bg-background-primary">
    <Card padding="sm">Small Padding</Card>
    <Card padding="md">Medium Padding</Card>
    <Card padding="lg">Large Padding</Card>
  </div>
);