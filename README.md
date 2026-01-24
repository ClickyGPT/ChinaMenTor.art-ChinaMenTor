# ChinaMenTor.art — Frontend Optimization Notes

This repository contains the frontend for **ChinaMenTor.art**, built with **Vite, React, and TypeScript**.

---

## 🚀 Performance Principles

### Build-Time Everything
- Tailwind CSS is built at compile time (no runtime generation).
- All dependencies are bundled via Vite for optimal tree-shaking and caching.

### Fast First Paint
- Code splitting implemented with `React.lazy` and `Suspense`.
- Images are lazy-loaded and optimized.
- Font weights are limited to reduce payload.

---

## 🎨 Design System: Carbon Alignment

This project aligns with principles from IBM’s **Carbon Design System**.

### Core Tenets
- **Clarity over decoration**: UI elements exist to serve the content and user goals.
- **Token-driven styling**: Semantic tokens are used for spacing, color, and typography.
- **Accessibility as a baseline**: Built-in support for keyboard navigation and screen readers.
- **Purposeful motion**: Animations communicate hierarchy or state changes.
- **Composable components**: Modular UI primitives in `components/ui/`.

### Component Structure
- `ui/Card`: Standardized modular container for feature content.
- `ui/Button`: Predictable interaction patterns with high visibility.
- `ui/Section`: Consistent vertical rhythm and layout spacing.

---

## 🧱 Architecture Decisions

### No CDN Dependencies
To ensure reliability and performance, the site avoids runtime CDN scripts for core logic (Tailwind, dependencies).

### Error Boundaries
Critical components are wrapped in Error Boundaries to prevent full-app crashes, ensuring a professional enterprise-grade experience.

---

## ♿ Accessibility
- Native cursor is preserved for all users.
- Skip-to-content link provided for keyboard users.
- ARIA labels and roles implemented on all interactive elements.
- Color contrast meets WCAG AA standards.

---

## 🛠️ Development Notes
- Use `import.meta.env.VITE_*` for environment variables.
- Animations must be cleaned up on component unmount.
- Always use the standard UI primitives to maintain design consistency.
