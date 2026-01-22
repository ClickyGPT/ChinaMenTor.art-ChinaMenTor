# ChinaMenTor.art - AI Video Repurposing MVP

## MVP Summary
ChinaMenTor.art is a marketing website for an AI-powered video repurposing service. The current Minimum Viable Product (MVP) features a modern, animated landing page built with React, TypeScript, and Vite, showcasing services for transforming video content using artificial intelligence.

### Key Features:
- Hero section with Three.js particle animations
- Service offerings (Instagram Reels, TikTok videos, etc.)
- Portfolio showcase
- Pricing plans
- Customer testimonials with auto-play carousel
- Workflow explanation
- Audience targeting information
- Call-to-action sections

### Technical Stack:
- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS (Token-driven)
- **Animations**: GSAP with ScrollTrigger
- **3D Effects**: Three.js
- **Smooth Scrolling**: Lenis
- **Design System**: Carbon-aligned UI components

---

## PRD Outline
### 1. Performance Optimization Requirements
**Priority: Critical**
- Replace CDN Tailwind CSS with proper build-time processing.
- Remove import maps and bundle dependencies via Vite for better caching.
- Optimize Three.js particle system (reduce count on mobile).
- Fix GSAP ScrollTrigger memory leaks with proper cleanup.
- Implement code splitting with lazy loading for below-the-fold components.

**Priority: High**
- Optimize image loading (lazy loading, WebP format).
- Reduce Google Fonts weights to only used variants (400, 600, 800).
- Implement font-display: swap for better loading performance.

### 2. Code Quality & Architecture Requirements
**Priority: Medium**
- Remove unnecessary React.FC type annotations.
- Add unique keys to mapped components.
- Implement error boundaries for graceful failure handling.
- Extract hardcoded data to separate data files.
- Use path aliases consistently.

### 3. User Experience Requirements
**Priority: High**
- Ensure animations perform at 60 FPS on mid-range devices.
- Disable heavy effects on mobile for battery life.
- Add loading states for lazy-loaded components.

### 4. Success Metrics
- Initial bundle size: <500KB
- First Contentful Paint: <1.5s
- Time to Interactive: <3s
- Lighthouse Performance Score: >90
- Consistent 60 FPS animations

---

## Design System & Governance
This project utilizes a **Carbon-aligned** design system with automated visual regression testing via **Chromatic**.

- **Tokens**: Critical design contracts (colors, spacing, typography).
- **Governance**: PRs are blocked if token contracts are broken without approval.
- **Visual Diffing**: 0.2% global threshold for component review; 0% for tokens.