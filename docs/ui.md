# 🧱 UI System Overview

This project aligns its UI architecture, accessibility, and motion behavior with **IBM’s Carbon Design System** principles.

## 🚀 Core Principles

- **Clarity over decoration**: Every element serves a functional purpose.
- **Token-driven styling**: No hardcoded hex values; use semantic tokens (`interactive-primary`, `border-strong`).
- **Accessibility by default**: WCAG AA compliance, native browser affordances preserved.
- **Predictable interaction**: UI behaves exactly as a user expects.

---

## 🏗️ Components

### `Button`
- **Primary**: One per section/surface. Focuses on the main conversion goal.
- **Secondary**: For supporting actions.
- **Ghost**: For low-priority navigation or auxiliary tasks.

### `Card`
- Uses borders to define hierarchy, not shadows.
- Becomes interactive only when actionable.

### `Section`
- Owns vertical rhythm.
- Spacing values are systemic (Carbon `spacing` scales).

---

## 🎨 Token Mapping

| Carbon Token | Tailwind Semantic Token | CSS Variable Value |
| --- | --- | --- |
| `$interactive-01` | `interactive-primary` | `#d3fd50` |
| `$ui-background` | `background-primary` | `#050505` |
| `$ui-01` | `background-secondary` | `#0a0a0a` |
| `$border-strong` | `border-strong` | `#262626` |
| `$text-01` | `text-primary` | `#f5f5f5` |

---

## ✅ Governance Checklist

- [ ] All spacing uses `ui/Section` or semantic padding tokens.
- [ ] No raw hex codes in component files.
- [ ] Accessibility: Focus rings are visible; ARIA labels are present.
- [ ] Interactive elements use the `hovered` state of the custom cursor.
- [ ] No decorative animations that don't communicate state or hierarchy.
