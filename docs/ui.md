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
- Owns vertical rhythm. Spacing values are systemic.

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

## ⚙️ Design Governance (Chromatic)

We use Chromatic for automated visual regression testing. **Tokens are contracts; Components are implementations.**

### 🚨 Baseline Rule Matrix

| Story Type | Auto-Accept | Manual Review | Blocking |
| --- | --- | --- | --- |
| **Token Stories** | ❌ Never | ✅ Always | ✅ Yes |
| **UI Components** | ❌ Never | ✅ Always | ✅ Yes |
| **Layout Wrappers** | ✅ Yes | ❌ No | ❌ No |
| **Docs Stories** | ✅ Yes | ❌ No | ❌ No |

### 🛠️ Visual Diff Thresholds
- **Global Threshold**: `0.2%` (allows for subpixel antialiasing/OS variance).
- **Tokens**: `0.0%` (Zero tolerance for color, spacing, or typography shifts).
- **Motion**: `0.5%` (Accommodates easing jitter while catching curve changes).

---

## 📋 PR Review Template
Use this snippet in every Pull Request:

```md
## 🎨 Visual Governance Check
- [ ] **No token changes** (Colors, Spacing, Typography are unchanged).
- [ ] **Token changes approved** (If changed, design sign-off is attached).
- [ ] **Chromatic diffs reviewed** (All implementation shifts are intentional).
- [ ] **No raw hex codes** (Only semantic tokens used).

**Chromatic Build Link**: [Insert Link]
```

### 🛑 PR is BLOCKED if:
- Token diff is unapproved.
- Color, spacing, or typography changed without design signoff.
- Chromatic build is skipped or failing.
