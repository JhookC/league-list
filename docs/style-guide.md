# League List — Style Guide

> Design token system for dual-theme (light/dark) sports league discovery app.

---

## Table of Contents

1. [Design Principles](#1-design-principles)
2. [Theme System](#2-theme-system)
3. [Color Tokens](#3-color-tokens)
4. [Typography](#4-typography)
5. [Spacing](#5-spacing)
6. [Border Radius](#6-border-radius)
7. [Shadows & Elevation](#7-shadows--elevation)
8. [Component Tokens](#8-component-tokens)
9. [Sport Colors](#9-sport-colors)
10. [Motion & Animation](#10-motion--animation)
11. [Accessibility](#11-accessibility)
12. [Implementation Notes](#12-implementation-notes)

---

## 1. Design Principles

- **Modern and elegant** — rounded shapes, soft shadows, generous whitespace
- **Dual theme** — light and dark, user-togglable, both first-class citizens
- **Friction-free** — every interaction should feel instant and intuitive
- **WCAG AA compliant** — all text passes 4.5:1 contrast, large text passes 3:1
- **Responsive** — mobile-first, adapts to tablet and desktop seamlessly
- **Sport-forward** — per-sport colors make scanning fast and visually engaging

---

## 2. Theme System

Implemented via CSS custom properties on `:root` and `[data-theme="dark"]`. Tailwind v4 references these variables directly — components use semantic class names (e.g., `bg-surface`) that resolve automatically based on the active theme.

```css
:root {
  /* Light theme (default) */
  --bg: #FAFAFA;
  --surface: #FFFFFF;
  /* ... all tokens defined here */
}

[data-theme="dark"] {
  --bg: #0F172A;
  --surface: #1E293B;
  /* ... dark overrides */
}
```

Theme toggle sets `data-theme` attribute on `<html>`. Persist preference in `localStorage`.

---

## 3. Color Tokens

### Accent — Coral/Red

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--accent` | `#DC2626` | `#F87171` | CTAs, links, active interactive states |
| `--accent-hover` | `#B91C1C` | `#EF4444` | Hover and pressed states |
| `--accent-subtle` | `#FEE2E2` | `rgba(248,113,113,0.15)` | Tinted backgrounds, badges |
| `--accent-foreground` | `#FFFFFF` | `#FFFFFF` | Text on accent-colored buttons |

**WCAG contrast verification:**

| Pair | Ratio | Rating |
|------|-------|--------|
| `#DC2626` on `#FFFFFF` (light accent on white) | 4.63:1 | AA normal text |
| `#F87171` on `#0F172A` (dark accent on dark bg) | 5.98:1 | AA normal text |
| `#B91C1C` on `#FFFFFF` (light hover on white) | 5.91:1 | AA normal text |
| `#FFFFFF` on `#DC2626` (foreground on accent) | 4.63:1 | AA normal text |
| `#FFFFFF` on `#F87171` (foreground on dark accent) | 3.22:1 | AA large text only |

### Surfaces

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--bg` | `#FAFAFA` | `#0F172A` | Page background |
| `--surface` | `#FFFFFF` | `#1E293B` | Cards, inputs, elevated containers |
| `--surface-hover` | `#F5F5F5` | `#334155` | Hover state for interactive surfaces |
| `--surface-alt` | `#F9FAFB` | `#253349` | Alternating row backgrounds |
| `--surface-elevated` | `#FFFFFF` | `#1E293B` | Modals, dropdowns, popovers |
| `--overlay` | `rgba(0,0,0,0.5)` | `rgba(0,0,0,0.7)` | Modal backdrop |

### Text

| Token | Light | Dark | Contrast (on surface) | Usage |
|-------|-------|------|-----------------------|-------|
| `--text-primary` | `#111827` | `#F1F5F9` | 15.4:1 / 13.8:1 | Headings, primary content |
| `--text-secondary` | `#6B7280` | `#94A3B8` | 5.0:1 / 4.6:1 | Descriptions, meta info |
| `--text-muted` | `#9CA3AF` | `#64748B` | 3.0:1 / 3.1:1 | Placeholders, disabled (large text only) |

### Borders

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--border` | `#E5E7EB` | `#1E293B` | Card borders (dark), dividers |
| `--border-strong` | `#D1D5DB` | `#334155` | Hover borders, focus rings |

### Semantic Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--success` | `#10B981` | Success states, confirmations |
| `--warning` | `#F59E0B` | Warning indicators |
| `--error` | `#EF4444` | Error states, validation |

---

## 4. Typography

### Font Stack

```css
--font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
             "Helvetica Neue", Arial, sans-serif;
```

System font stack — zero loading cost, no FOIT/FOUT, no CLS. Feels native on every platform.

### Type Scale

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `--text-xs` | 12px | 400 | 1.5 | Badges, captions, timestamps |
| `--text-sm` | 14px | 400 | 1.5 | Secondary text, alternate league names |
| `--text-base` | 16px | 400 | 1.5 | Body text, card content |
| `--text-lg` | 18px | 600 | 1.4 | Card titles, league names |
| `--text-xl` | 20px | 600 | 1.3 | Section headings, badge title |
| `--text-2xl` | 24px | 700 | 1.2 | Page title, carousel headlines |
| `--text-3xl` | 30px | 700 | 1.2 | Hero carousel sport name |

### Font Weights

| Token | Value | Usage |
|-------|-------|-------|
| `--font-normal` | 400 | Body, secondary text |
| `--font-medium` | 500 | Chips, labels, metadata |
| `--font-semibold` | 600 | Card titles, section headings |
| `--font-bold` | 700 | Page title, hero display text |

---

## 5. Spacing

8px base grid. All spacing tokens are multiples of 4px.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight inline gaps (icon-to-text) |
| `--space-2` | 8px | Chip padding-y, small gaps |
| `--space-3` | 12px | Card internal padding (compact), chip padding-x |
| `--space-4` | 16px | Card padding, list item gaps |
| `--space-5` | 20px | Between related sections |
| `--space-6` | 24px | Major section spacing |
| `--space-8` | 32px | Page-level horizontal margins |
| `--space-10` | 40px | Hero section padding, large vertical gaps |

---

## 6. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 8px | Small inner elements |
| `--radius-md` | 12px | Inputs, search bar |
| `--radius-lg` | 16px | League cards, main containers |
| `--radius-xl` | 20px | Modals, bottom sheets |
| `--radius-full` | 9999px | Chips, pill buttons, avatars, FABs |

---

## 7. Shadows & Elevation

### Light Theme — Box Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift (chips, small elements) |
| `--shadow-md` | `0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)` | Cards (default) |
| `--shadow-lg` | `0 4px 12px rgba(0,0,0,0.1)` | Card hover, elevated elements |
| `--shadow-xl` | `0 8px 24px rgba(0,0,0,0.12)` | Modals, dropdowns |

### Dark Theme — Border-Based Elevation

Shadows are invisible on dark backgrounds. Dark theme uses border-based elevation.

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 0 0 1px var(--border)` | Chips, small elements |
| `--shadow-md` | `0 0 0 1px var(--border)` | Cards (default) |
| `--shadow-lg` | `0 0 0 1px var(--border-strong)` | Card hover |
| `--shadow-xl` | `0 0 0 1px var(--border-strong), 0 4px 24px rgba(0,0,0,0.3)` | Modals |

---

## 8. Component Tokens

### League List Rows

| Property | Value |
|----------|-------|
| Min height | 48px |
| Padding | `var(--space-3) var(--space-4)` (12px vertical, 16px horizontal) |
| Gap | `var(--space-3)` (12px) |
| Layout | `flex items-center` |
| Hover | `bg: var(--surface-hover)`, `transition-colors var(--duration-fast)` |
| Alternating rows | `bg: var(--surface-alt)` |
| Sport icon | 28px × 28px, 20px font, line-height 1 |
| League name | `var(--text-sm)`, `var(--font-semibold)`, `var(--text-primary)`, truncate |
| Alternate name | `var(--text-xs)`, `var(--text-muted)`, truncate, hidden on mobile |
| Sport text | `var(--text-xs)`, `var(--font-medium)`, sport color CSS variable, hidden below md |
| Favorite star (active) | `fill: var(--accent)`, `stroke: var(--accent)`, `animate-star-pop` |
| Favorite star (inactive) | `fill: none`, `stroke: var(--text-muted)` |
| Star size | `w-4 h-4` (16px) |

### Primary Button (CTA)

| State | Style |
|-------|-------|
| Default | `bg: var(--accent)`, `color: var(--accent-foreground)`, `radius: var(--radius-md)` |
| Hover | `bg: var(--accent-hover)` |
| Disabled | 50% opacity, `pointer-events: none` |
| Sizes | sm: 32px height, md: 36px height, lg: 44px height |
| Padding | `var(--space-2) var(--space-6)` |
| Font | `var(--text-base)`, `var(--font-semibold)` |

### Search Input

| Property | Value |
|----------|-------|
| Background | `var(--surface)` |
| Border | `1px solid var(--border)` |
| Focus | border → `var(--accent)`, `box-shadow: 0 0 0 3px var(--accent-subtle)` |
| Radius | `rounded-md` (Tailwind default) |
| Min height | `min-h-9` (36px) |
| Padding | `var(--space-2) var(--space-3)` |
| Placeholder | `var(--text-muted)` |
| Text | `var(--text-primary)` |
| Font | `var(--text-base)` |

### Dropdown (Compound)

Reusable compound component (`Dropdown`, `DropdownTrigger`, `DropdownMenu`, `DropdownOption`). Used for sport filter and other select-style controls.

| Property | Value |
|----------|-------|
| Trigger | `role="combobox"`, `aria-expanded`, `aria-haspopup="listbox"`, `aria-activedescendant` |
| Menu position | `absolute z-50 mt-1`, full width |
| Menu max height | 240px, `overflow-auto` |
| Menu background | `bg: var(--surface-elevated)` |
| Menu shadow | `var(--shadow-xl)` |
| Menu radius | `rounded-md` |
| Menu padding | `py-1` |
| Option min height | 36px |
| Option padding | `var(--space-2) var(--space-3)` |
| Option font | `var(--text-sm)` |
| Option hover | `bg: var(--surface-hover)`, `transition-colors var(--duration-fast)` |
| Selected option | `color: var(--accent)`, `font-weight: var(--font-medium)` |
| Keyboard nav | Arrow keys to highlight, Enter to select, Escape to close |

### Badge Modal (Desktop)

| Property | Value |
|----------|-------|
| Overlay | `var(--overlay)`, `animate-overlay-fade` |
| Panel | `bg: var(--surface-elevated)`, `radius: var(--radius-xl)`, `shadow: var(--shadow-xl)` |
| Max width | 480px |
| Margin | `mx: var(--space-4)` |
| Padding | `var(--space-6)` |
| Entry animation | `animate-modal-enter`: `scale(0.95) → 1`, `opacity 0 → 1`, `var(--duration-normal)` `var(--ease-out)` |
| Badge title | `var(--text-xl)`, `var(--font-semibold)`, `var(--text-primary)`, centered |
| Badge image | `w-48` (192px), aspect-square |

### Badge Bottom Sheet (Mobile)

| Property | Value |
|----------|-------|
| Overlay | `var(--overlay)`, `animate-overlay-fade` |
| Panel | `bg: var(--surface-elevated)`, top radius: `var(--radius-xl)`, bottom: 0 |
| Padding | `var(--space-6)`, bottom: `var(--space-8)` |
| Drag bar | `w-10 h-1` (40px × 4px), `var(--border-strong)`, `radius: var(--radius-full)` |
| Entry animation | `translateY(100%) → 0`, `var(--duration-slow)` `var(--ease-spring)` |
| Close animation | 300ms |
| Close gesture | Swipe down |
| Badge image | `w-36` (144px), aspect-square |

### Hero Carousel

| Property | Value |
|----------|-------|
| Card radius | `var(--radius-lg)` |
| Card min height | `min-h-40` (mobile), `min-h-45` (sm+) |
| Card padding | `p-5` (mobile), `p-8` (sm+) |
| Card background | Sport-themed gradient (per slide) |
| Headline | white, `text-2xl`/`text-3xl`, bold, `text-shadow: 0 2px 4px rgba(0,0,0,0.3)` |
| Sport label | white at 70% opacity, `text-xs`/`text-sm`, semibold, uppercase, tracking-widest |
| Subtitle | white at 85% opacity, `text-base`/`text-lg`, `text-shadow: 0 1px 2px rgba(0,0,0,0.2)` |
| Content max width | 40% |
| Dot indicator | inactive: `var(--text-muted)`, active: `var(--accent)` |
| Dot size | 8px, active: 24px wide (pill) |
| Dot transition | `var(--duration-normal)` `var(--ease-out)` |
| Slide transition | **600ms** (`var(--duration-carousel)`) ease-in-out, opacity + translateX |
| Auto-advance | 5000ms interval |
| Swipe threshold | 100px |
| Slide image | positioned at left 75%, height 260px, `drop-shadow(0 4px 16px rgba(0,0,0,0.5))` |

### RecentWinsTicker

| Property | Value |
|----------|-------|
| Height | 44px |
| Background | `var(--surface)` |
| Border | top and bottom `1px solid var(--border)` |
| Mask | `linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)` |
| Animation | `animate-ticker`: 60s linear infinite horizontal scroll |
| Text | `var(--text-secondary)` for labels |
| Win amounts | `var(--success)`, `font-weight: 600` |
| Item gap | `var(--space-2)` (8px) |

### Close Button

| Property | Value |
|----------|-------|
| Position | `absolute top-(--space-3) right-(--space-3)` |
| Touch target | 44px × 44px (`min-w-11 min-h-11`) |
| Background | transparent |
| Color | `var(--text-secondary)` → `var(--text-primary)` on hover |
| Transition | `transition-colors var(--duration-fast)` |
| Icon size | `w-6 h-6` (24px) |
| Focus ring | `3px ring-(--color-accent-subtle)` |
| Border radius | `rounded-sm` |

### Data Source Toggle

| Property | Value |
|----------|-------|
| Layout | `inline-flex rounded-md` |
| Container bg | `var(--surface-hover)` |
| Container padding | `var(--space-1)` (4px) |
| Gap | `var(--space-1)` (4px) |
| Label padding | `px-(--space-3) py-(--space-2)` (12px, 8px) |
| Label min height | 36px |
| Label radius | `rounded-sm` |
| Font | `var(--text-sm)`, `var(--font-medium)` |
| Active segment | `bg: var(--surface)`, `color: var(--text-primary)`, `shadow: var(--shadow-sm)` |
| Inactive segment | `color: var(--text-secondary)` |
| Transition | `var(--duration-fast)` |
| Focus ring | `3px ring-(--color-accent-subtle)` |

### Theme Toggle

| Property | Value |
|----------|-------|
| Shape | `rounded-full` |
| Padding | `p-2` (8px) |
| Layout | `inline-flex items-center justify-center` |
| Hover | `bg: var(--surface-hover)` |
| Transition | `transition-colors var(--duration-fast)` |
| Icon size | 20px × 20px |
| Focus ring | `3px ring-(--color-accent-subtle)` |

### Icon Button

| Property | Value |
|----------|-------|
| Touch target | 44px minimum (`min-w-11 min-h-11`) |
| Shape | `aspect-square` |
| Background | transparent |
| Hover | `bg: var(--surface-hover)` |
| Transition | `transition-colors var(--duration-fast)` |
| Focus ring | `3px ring-(--color-accent-subtle)` |

### Skeleton Loaders

| Property | Value |
|----------|-------|
| Base color (light) | `#E5E7EB` |
| Shimmer color (light) | `#F3F4F6` |
| Base color (dark) | `#1E293B` |
| Shimmer color (dark) | `#334155` |
| Animation | Gradient sweep left → right, 1.5s loop |
| Radius | Match the component being loaded |

---

## 9. Sport Colors

Defined as CSS custom properties (`--color-sport-*`). In light theme, values are the raw bright colors. In dark theme, values swap to the **darkened WCAG variants** so components can use the same variable in both themes without additional logic.

| Sport | CSS Variable | Light Value | Dark Value | Association |
|-------|-------------|-------------|------------|-------------|
| Soccer | `--color-sport-soccer` | `#10B981` | `#047857` | Grass, playing field |
| Basketball | `--color-sport-basketball` | `#F97316` | `#C2410C` | Basketball (the ball) |
| Motorsport | `--color-sport-motorsport` | `#EF4444` | `#DC2626` | Racing, speed, Ferrari |
| Baseball | `--color-sport-baseball` | `#3B82F6` | `#1D4ED8` | Diamond, Dodgers blue |
| Ice Hockey | `--color-sport-ice-hockey` | `#06B6D4` | `#0E7490` | Ice, cold |
| Tennis | `--color-sport-tennis` | `#84CC16` | `#4D7C0F` | Tennis ball, grass court |
| MMA | `--color-sport-mma` | `#8B5CF6` | `#6D28D9` | Cage, intensity |
| Cricket | `--color-sport-cricket` | `#F59E0B` | `#B45309` | Pitch, leather ball |

### Sport Color Usage

**League list rows:**
- Sport text uses the CSS variable directly (`color: var(--color-sport-*)`)
- Sport icon sized at 28px with emoji

**Carousel gradients:**
- From sport color (darker) to transparent or black
- White text overlaid with text-shadow

### WCAG Notes for Sport Colors on Light Theme

Some raw sport colors are too light for small text on white backgrounds. The CSS variable approach handles this: light theme uses raw colors (acceptable for large text and backgrounds), while the darkened variants are available for small text contexts.

| Sport | Raw Color | Darkened Variant | Ratio on white |
|-------|-----------|------------------|----------------|
| Soccer | `#10B981` | `#047857` | 4.9:1 |
| Basketball | `#F97316` | `#C2410C` | 4.6:1 |
| Tennis | `#84CC16` | `#4D7C0F` | 4.8:1 |
| Cricket | `#F59E0B` | `#B45309` | 4.6:1 |
| Ice Hockey | `#06B6D4` | `#0E7490` | 4.6:1 |

Baseball (`#3B82F6` → `#1D4ED8`, 5.2:1), Motorsport (`#EF4444` → `#DC2626`, 4.6:1), and MMA (`#8B5CF6` → `#6D28D9`, 5.1:1) also use darkened variants.

---

## 10. Motion & Animation

All animations respect `prefers-reduced-motion`. When reduced motion is enabled, all durations collapse to 0.01ms.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Timing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-fast` | 150ms | Micro-interactions (hover, chip select) |
| `--duration-normal` | 200ms | Standard transitions (focus, modal entry) |
| `--duration-slow` | 300ms | Larger animations (bottom sheet, card stagger) |
| `--duration-carousel` | 600ms | Carousel slide transition |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, reveals |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Bouncy interactions (favorite star, chip pop) |

### Component Animations

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Cards (filter change) | Opacity crossfade via `useTransition` | 200ms | ease |
| Skeleton shimmer | Gradient sweep left → right | 1.5s loop | linear |
| Carousel slides | Opacity + translateX | 600ms (`--duration-carousel`) | ease-in-out |
| Modal (desktop) | `scale(0.95) → 1` + fade | 200ms (`--duration-normal`) | `--ease-out` |
| Overlay fade | `opacity 0 → 1` | 200ms (`--duration-normal`) | ease |
| Bottom sheet (mobile) | `translateY(100%) → 0` | 300ms (`--duration-slow`) | `--ease-spring` |
| Badge image | `blur(10px) → blur(0)` + fade | 400ms | ease |
| Favorite star | Pop (`1 → 1.3 → 0.9 → 1`) + rotate | 300ms (`--duration-slow`) | `--ease-spring` |
| Row hover (desktop) | `bg → var(--surface-hover)` color transition | 150ms (`--duration-fast`) | ease |
| Search input focus | Border color transition | 200ms | ease |
| Carousel dot (active) | Width expand 8px → 24px | 200ms (`--duration-normal`) | `--ease-out` |
| Ticker scroll | `translate3d(0) → translate3d(-50%)` | 60s | linear infinite |

### What NOT to Animate

- Filter dropdown open/close — instant feels better for utility UI
- Scroll behavior — native is always smoother
- Every list re-render — opacity transition via `useTransition` is sufficient

---

## 11. Accessibility

### Color Contrast Requirements

- **Normal text (< 18px):** minimum 4.5:1 against background — AA
- **Large text (≥ 18px bold or ≥ 24px):** minimum 3:1 against background — AA
- **Interactive components and icons:** minimum 3:1 against adjacent colors
- All accent colors verified (see Section 3 WCAG table)
- Sport colors use darkened variants on light backgrounds (see Section 9)

### Touch Targets

- Minimum 48px × 48px on mobile for all interactive elements
- Chips, buttons, and card tap areas meet this minimum

### Focus Indicators

- Visible focus ring: `box-shadow: 0 0 0 3px var(--accent-subtle)`
- Never remove `:focus-visible` outlines
- Focus ring uses accent color for consistent branding

### Motion

- All animations gated behind `prefers-reduced-motion` check
- No animations that flash or strobe
- Carousel auto-advance pauses on hover/focus

### Semantic HTML

- Use `<main>`, `<header>`, `<section>`, `<dialog>` appropriately
- `aria-live="polite"` on dynamic content (search results count)
- `aria-modal="true"` on modals
- Keyboard navigation: Tab, Enter, Escape, arrow keys

---

## 12. Implementation Notes

### Tailwind v4 Integration

Define CSS custom properties in `src/index.css`. Tailwind v4 automatically picks up CSS variables defined at `:root`.

```css
/* src/index.css */
@import "tailwindcss";

:root {
  --color-bg: #FAFAFA;
  --color-surface: #FFFFFF;
  --color-surface-hover: #F5F5F5;
  --color-surface-alt: #F9FAFB;
  --color-surface-elevated: #FFFFFF;
  --color-accent: #DC2626;
  --color-accent-hover: #B91C1C;
  --color-accent-subtle: #FEE2E2;
  --color-accent-foreground: #FFFFFF;
  --color-text-primary: #111827;
  --color-text-secondary: #6B7280;
  --color-text-muted: #9CA3AF;
  --color-border: #E5E7EB;
  --color-border-strong: #D1D5DB;
  --color-sport-soccer: #10B981;
  --color-sport-basketball: #F97316;
  /* ... other sport colors, shadows, radii, spacing */
}

[data-theme="dark"] {
  --color-bg: #0F172A;
  --color-surface: #1E293B;
  --color-surface-hover: #334155;
  --color-surface-alt: #253349;
  --color-surface-elevated: #1E293B;
  --color-accent: #F87171;
  --color-accent-hover: #EF4444;
  --color-accent-subtle: rgba(248,113,113,0.15);
  --color-accent-foreground: #FFFFFF;
  --color-text-primary: #F1F5F9;
  --color-text-secondary: #94A3B8;
  --color-text-muted: #64748B;
  --color-border: #1E293B;
  --color-border-strong: #334155;
  --color-sport-soccer: #047857;
  --color-sport-basketball: #C2410C;
  /* ... darkened sport variants for WCAG */
}
```

Usage in components — no `dark:` prefix needed:

```html
<!-- League list row -->
<div class="flex items-center min-h-12 px-(--space-4) py-(--space-3) gap-(--space-3)
            transition-colors duration-(--duration-fast) hover:bg-(--color-surface-hover)">
  <span class="text-sm font-semibold text-(--color-text-primary) truncate">Premier League</span>
  <span class="text-xs text-(--color-text-muted) truncate">EPL</span>
</div>
```

### Theme Toggle

```typescript
function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
}

// On load — respect system preference, then localStorage override
const stored = localStorage.getItem("theme");
const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
document.documentElement.dataset.theme = stored ?? preferred;
```

### File Location

All style tokens live in `src/index.css`. No separate theme files needed — CSS custom property overrides keep everything in one place.
