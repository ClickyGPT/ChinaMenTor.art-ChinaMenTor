import React from 'react';
import Button from './Button';

export default {
  title: 'UI/Button',
  component: Button,
  tags: ['ui', 'review'],
};

export const Variants = () => (
  <div className="flex flex-col gap-4 p-8 bg-background-primary">
    <div className="flex gap-4">
      <Button variant="primary">Primary Action</Button>
      <Button variant="secondary">Secondary Action</Button>
      <Button variant="ghost">Ghost Action</Button>
    </div>
    <div className="flex gap-4">
      <Button variant="primary" disabled>Primary Disabled</Button>
      <Button variant="secondary" disabled>Secondary Disabled</Button>
      <Button variant="ghost" disabled>Ghost Disabled</Button>
    </div>
  </div>
);

export const Sizes = () => (
  <div className="flex items-center gap-4 p-8 bg-background-primary">
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </div>
);

export const FullWidth = () => (
  <div className="w-full max-w-md p-8 bg-background-primary">
    <Button fullWidth>Full Width Button</Button>
  </div>
);