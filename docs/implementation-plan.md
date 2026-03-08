# League List — Implementation Plan

> Build log documenting the actual implementation of the Sports League List app across 13 linear commits on `main`.

**Companion docs:** [Design Document](./league-list-design.md) | [Style Guide](./style-guide.md)

---

## Strategy

- **Branching:** All work committed linearly to `main`.
- **Build order:** Sequential — each commit builds on the last.
- **Commits:** User-controlled. Never auto-commit.
- **Scaffold:** Vite React-TS template via `pnpm create vite`, then layer dependencies.

---

## Build Sequence

```
Task 0: Scaffold
  │
Task 1: Tailwind + Biome + Config
  │
Task 2: API Client + Types
  │
Task 3: League List + Card
  │
Task 4: Search + Debounce
  │
Task 5: Sport Dropdown Filter
  │
Task 6: Badge Modal + Bottom Sheet
  │
Task 7: Dark Mode + Theme
  │
Task 8: Favorites
  │
Task 9: Hero Carousel
  │
Task 10: Discovery Ticker
  │
Task 11: Virtualized List
  │
Task 12: Accessibility + Context + Polish
```

---

## Task 0: Project Scaffold

**Commit:** `bbfd3b2` — `chore: scaffold Vite + React + TypeScript project`

**Scope:**
1. `pnpm create vite league-list --template react-ts`
2. Base project files: `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
3. Entry point: `src/main.tsx`, `src/App.tsx`
4. `.gitignore`, `package.json`, `index.html`

**Files created:**
- `index.html`, `package.json`, `pnpm-lock.yaml`
- `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
- `src/App.tsx`, `src/main.tsx`
- `.gitignore`

---

## Task 1: Tailwind + Biome + Config

**Commit:** `97f7bf3` — `chore: add Tailwind, Biome, and project config`

**Scope:**
1. Install dependencies: `@tanstack/react-query`, `fuse.js`, `tailwindcss@4`
2. Install dev dependencies: `@biomejs/biome`
3. Configure Biome (`biome.json`)
4. Configure TypeScript strict mode
5. CSS custom property tokens in `src/index.css` (full light/dark theme from style guide)
6. `.env.example` with API base URL

**Files created/modified:**
- `biome.json`
- `src/index.css` — CSS custom properties for theming
- `.env.example`
- Updated `package.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`

---

## Task 2: API Client + Types

**Commit:** `cb7205f` — `feat: add API client and league types`

**Scope:**
1. `src/api/client.ts` — fetch wrapper with base URL, JSON parsing, typed `ApiError`
2. `src/api/leagues.ts` — `fetchAllLeagues()`, `fetchSeasonBadges(leagueId)`
3. `src/features/leagues/types.ts` — `League` type (`idLeague`, `strLeague`, `strSport`, `strLeagueAlternate`)
4. `src/features/badge/types.ts` — `SeasonBadge` type
5. `src/shared/constants.ts` — API URLs, sport colors, query keys

**Files created:**
- `src/api/client.ts`
- `src/api/leagues.ts`
- `src/features/leagues/types.ts`
- `src/features/badge/types.ts`
- `src/shared/constants.ts`

---

## Task 3: League List + Card

**Commit:** `0d0066c` — `feat: add league list with card component`

**Scope:**
1. `src/data/sampleLeagues.ts` — ~500 leagues across 8 sports, matching `League` type shape
2. `src/data/mockLeagueDetails.ts` — enrichment layer with mock popularity scores for sort
3. `src/features/leagues/components/LeagueCard.tsx` — card UI with league name, alternate name, sport badge, favorite star icon
4. `src/features/leagues/components/LeagueList.tsx` — list rendering with skeleton loading and empty state
5. `src/features/leagues/hooks/useLeagues.ts` — TanStack Query wrapper, switches between API/sample based on source
6. `src/shared/components/DataSourceToggle.tsx` — switch between "Live API" / "Sample Data" (positioned in header)
7. `src/shared/components/Button.tsx` — reusable button component
8. `src/shared/components/Skeleton.tsx` — shimmer skeleton loader
9. `src/assets/icons/StarIcon.tsx` — favorite star icon
10. Initial `src/App.tsx` integration with `QueryClientProvider`

**Files created:**
- `src/data/sampleLeagues.ts`
- `src/data/mockLeagueDetails.ts`
- `src/features/leagues/components/LeagueCard.tsx`
- `src/features/leagues/components/LeagueList.tsx`
- `src/features/leagues/hooks/useLeagues.ts`
- `src/shared/components/DataSourceToggle.tsx`
- `src/shared/components/Button.tsx`
- `src/shared/components/Skeleton.tsx`
- `src/assets/icons/StarIcon.tsx`, `src/assets/icons/index.ts`

---

## Task 4: Search + Debounce

**Commit:** `5d9516e` — `feat: add search bar with debounced filtering`

**Scope:**
1. `src/features/leagues/hooks/useLeagueFilters.ts` — Fuse.js integration with `useTransition`, derives sport list from data, combines search + sport filter + sort options (popular, A-Z, Z-A) with mock popularity enrichment
2. `src/shared/components/SearchInput.tsx` — styled search input with `aria-label`, focus ring
3. `src/shared/hooks/useDebounce.ts` — generic debounce hook (300ms default)

**Files created:**
- `src/features/leagues/hooks/useLeagueFilters.ts`
- `src/shared/components/SearchInput.tsx`
- `src/shared/hooks/useDebounce.ts`

---

## Task 5: Sport Dropdown Filter

**Commit:** `d493d00` — `feat: add sport type dropdown filter`

**Scope:**
1. Compound Dropdown pattern with shared context:
   - `src/shared/components/Dropdown/Dropdown.tsx` — root provider
   - `src/shared/components/Dropdown/DropdownContext.ts` — shared context for open state, selection, keyboard nav
   - `src/shared/components/Dropdown/DropdownTrigger.tsx` — button trigger with ARIA attributes
   - `src/shared/components/Dropdown/DropdownMenu.tsx` — positioned menu with keyboard navigation (arrow keys, Enter, Escape)
   - `src/shared/components/Dropdown/DropdownOption.tsx` — individual option with active/selected state
   - `src/shared/components/Dropdown/index.ts` — barrel export
2. `src/features/leagues/components/LeagueFilters.tsx` — composed SearchInput + SportDropdown + sort options, shows "Showing X of Y leagues" with `aria-live`

**Files created:**
- `src/shared/components/Dropdown/Dropdown.tsx`
- `src/shared/components/Dropdown/DropdownContext.ts`
- `src/shared/components/Dropdown/DropdownMenu.tsx`
- `src/shared/components/Dropdown/DropdownOption.tsx`
- `src/shared/components/Dropdown/DropdownTrigger.tsx`
- `src/shared/components/Dropdown/index.ts`
- `src/features/leagues/components/LeagueFilters.tsx`

---

## Task 6: Badge Modal + Bottom Sheet

**Commit:** `ed3555e` — `feat: add badge modal with season lookup`

**Scope:**
1. `src/features/badge/hooks/useSeasonBadge.ts` — TanStack Query, `enabled: !!leagueId`, `staleTime: 5min`
2. `src/features/badge/components/BadgeImage.tsx` — image with `onError` fallback placeholder
3. `src/features/badge/components/BadgeContent.tsx` — shared content layout for modal and bottom sheet
4. `src/features/badge/components/BadgeModal.tsx` — desktop centered overlay, Escape to close, React Portal
5. `src/features/badge/components/BadgeBottomSheet.tsx` — mobile bottom sheet wrapper
6. `src/features/badge/components/CloseButton.tsx` — reusable close button
7. `src/shared/components/Modal.tsx` — generic modal with overlay, focus management, Portal
8. `src/shared/components/BottomSheet.tsx` — generic bottom sheet with drag bar, swipe-to-close
9. `src/shared/hooks/useMediaQuery.ts` — responsive breakpoint hook (switches modal vs bottom sheet at 640px)
10. `src/shared/hooks/useModalBehavior.ts` — shared open/close, body scroll lock, Escape key handling
11. `src/assets/icons/CloseIcon.tsx`, `src/assets/icons/ImagePlaceholderIcon.tsx`

**Files created:**
- `src/features/badge/hooks/useSeasonBadge.ts`
- `src/features/badge/components/BadgeImage.tsx`
- `src/features/badge/components/BadgeContent.tsx`
- `src/features/badge/components/BadgeModal.tsx`
- `src/features/badge/components/BadgeBottomSheet.tsx`
- `src/features/badge/components/CloseButton.tsx`
- `src/shared/components/Modal.tsx`
- `src/shared/components/BottomSheet.tsx`
- `src/shared/hooks/useMediaQuery.ts`
- `src/shared/hooks/useModalBehavior.ts`
- `src/assets/icons/CloseIcon.tsx`, `src/assets/icons/ImagePlaceholderIcon.tsx`

---

## Task 7: Dark Mode + Theme

**Commit:** `0077c15` — `feat: add dark mode toggle and theme system`

**Scope:**
1. `src/shared/hooks/useTheme.ts` — reads localStorage + `prefers-color-scheme`, sets `data-theme` on `<html>`
2. `src/shared/hooks/useLocalStorage.ts` — generic localStorage hook with JSON serialization
3. `src/shared/components/ThemeToggle.tsx` — light/dark toggle button
4. `src/assets/icons/MoonIcon.tsx`, `src/assets/icons/SunIcon.tsx`

**Files created:**
- `src/shared/hooks/useTheme.ts`
- `src/shared/hooks/useLocalStorage.ts`
- `src/shared/components/ThemeToggle.tsx`
- `src/assets/icons/MoonIcon.tsx`, `src/assets/icons/SunIcon.tsx`

---

## Task 8: Favorites

**Commit:** `b692aa9` — `feat: add favorites system`

**Scope:**
1. `src/features/leagues/hooks/useFavorites.ts` — localStorage-backed favorites with toggle/isFavorite
2. Favorites toggle button added to `LeagueFilters.tsx` — filters list to show only favorites
3. LeagueCard and LeagueList updated to accept favorite state and toggle callback

**Files created:**
- `src/features/leagues/hooks/useFavorites.ts`

**Files modified:**
- `src/App.tsx`
- `src/features/leagues/components/LeagueFilters.tsx`
- `src/features/leagues/components/LeagueList.tsx`

---

## Task 9: Hero Carousel

**Commit:** `a965394` — `feat: add hero carousel`

**Scope:**
1. `src/features/carousel/hooks/useCarousel.ts` — auto-advance (5s), pause on hover, next/prev/goTo
2. `src/features/carousel/data.ts` — slide content (sport name, headline, gradient colors, image paths)
3. `src/features/carousel/components/CarouselSlide.tsx` — individual slide with gradient background, sport image
4. `src/features/carousel/components/HeroCarousel.tsx` — container with dot indicators, touch/swipe support
5. WebP sport images: basketball, cricket, formula1, soccer, ufc

**Files created:**
- `src/features/carousel/hooks/useCarousel.ts`
- `src/features/carousel/data.ts`
- `src/features/carousel/components/CarouselSlide.tsx`
- `src/features/carousel/components/HeroCarousel.tsx`
- `src/assets/carousel/*.webp` (5 images)

---

## Task 10: Discovery Ticker

**Commit:** `8a94cf3` — `feat: add discovery ticker`

**Scope:**
1. `src/features/discovery/components/RecentWinsTicker.tsx` — animated marquee of simulated recent wins, CSS keyframe scroll animation, `prefers-reduced-motion` respected
2. `src/features/discovery/data.ts` — sample ticker data (recent win events)

**Files created:**
- `src/features/discovery/components/RecentWinsTicker.tsx`
- `src/features/discovery/data.ts`

---

## Task 11: Virtualized List

**Commit:** `44f49bc` — `feat: add virtualized list for performance`

**Scope:**
1. Install `@tanstack/react-virtual`
2. Refactor `LeagueList.tsx` to use `useVirtualizer` for DOM-efficient rendering
3. Fixed row height estimate, overscan for smooth scrolling

**Files modified:**
- `src/features/leagues/components/LeagueList.tsx`
- `package.json`, `pnpm-lock.yaml`

---

## Task 12: Accessibility + Context + Polish

**Commit:** `96a9b37` — `feat: add accessibility, context, and polish`

**Scope:**
1. `src/features/leagues/context/LeagueContext.tsx` — centralized state provider composing `useLeagues`, `useLeagueFilters`, `useFavorites` into a single context
2. `src/shared/components/ErrorBoundary.tsx` — React error boundary
3. `src/shared/components/ErrorFallback.tsx` — error UI with retry button
4. Refactor `App.tsx` to use `LeagueContext` provider, simplifying prop threading
5. Refactor `LeagueFilters.tsx` and `LeagueList.tsx` to consume context instead of props
6. Semantic HTML (`<main>`, `<header>`, `<section>`)
7. `aria-live="polite"` on results count
8. Keyboard navigation improvements

**Files created:**
- `src/features/leagues/context/LeagueContext.tsx`
- `src/shared/components/ErrorBoundary.tsx`
- `src/shared/components/ErrorFallback.tsx`

**Files modified:**
- `src/App.tsx`
- `src/features/leagues/components/LeagueFilters.tsx`
- `src/features/leagues/components/LeagueList.tsx`

---

## Post-Build Fixes

### Fix: Star character rendering
**Commit:** `eb69b47` — `fix: render star character in favorites button`
- Fixed favorites toggle button star rendering in `LeagueFilters.tsx`

### Fix: Duplicate keys + favicon
**Commit:** `e5cd96c` — `fix: resolve duplicate key warnings and missing favicon`
- Fixed duplicate React key warnings in `LeagueList.tsx`
- Added favicon link to `index.html`

### Docs: README + AI tools
**Commit:** `4fc399d` — `docs: add README and AI tools documentation`
- `README.md` — project overview, setup, architecture
- `AI_TOOLS.md` — AI tools disclosure for Sporty Group submission

---

## Architecture Summary

### Feature-Sliced Structure

```
src/
├── api/                          # API client layer
│   ├── client.ts                 # Fetch wrapper with error handling
│   └── leagues.ts                # League + badge API functions
├── assets/
│   ├── carousel/                 # Sport hero images (WebP)
│   └── icons/                    # SVG icon components
├── data/
│   ├── sampleLeagues.ts          # ~500 offline leagues
│   └── mockLeagueDetails.ts      # Popularity enrichment for sort
├── features/
│   ├── badge/
│   │   ├── components/           # BadgeModal, BottomSheet, Image, Content, CloseButton
│   │   ├── hooks/useSeasonBadge  # TanStack Query for badge lookup
│   │   └── types.ts
│   ├── carousel/
│   │   ├── components/           # HeroCarousel, CarouselSlide
│   │   ├── hooks/useCarousel     # Auto-advance, pause, navigation
│   │   └── data.ts               # Slide definitions
│   ├── discovery/
│   │   ├── components/           # RecentWinsTicker
│   │   └── data.ts               # Ticker event data
│   └── leagues/
│       ├── components/           # LeagueCard, LeagueList, LeagueFilters
│       ├── context/              # LeagueContext (composing hooks)
│       └── hooks/                # useLeagues, useLeagueFilters, useFavorites
├── shared/
│   ├── components/               # Button, Dropdown/*, Modal, BottomSheet,
│   │                             # SearchInput, Skeleton, ThemeToggle,
│   │                             # DataSourceToggle, ErrorBoundary, ErrorFallback
│   ├── hooks/                    # useDebounce, useLocalStorage, useMediaQuery,
│   │                             # useModalBehavior, useTheme
│   └── constants.ts              # API URLs, sport colors, query keys
├── App.tsx                       # Root composition
├── index.css                     # CSS custom properties + theme tokens
└── main.tsx                      # Entry point
```

### Key Patterns

- **LeagueContext** — centralized provider composing `useLeagues`, `useLeagueFilters`, and `useFavorites` into a single context, eliminating prop drilling
- **Compound Dropdown** — `Dropdown`, `Trigger`, `Menu`, `Option` components sharing context for keyboard navigation and ARIA compliance
- **Responsive Badge View** — `useMediaQuery` switches between `BadgeModal` (desktop) and `BadgeBottomSheet` (mobile) at 640px
- **Sort with Mock Enrichment** — `mockLeagueDetails.ts` provides popularity scores enabling sort by Popular, A-Z, Z-A
- **Discovery Ticker** — CSS keyframe marquee animation for simulated recent win events

---

## Rules

1. **Never auto-commit** — user decides when to commit
2. **Zero tolerance** for lint and TypeScript errors in every commit
3. **Style guide tokens** used consistently — no hardcoded colors/spacing
4. **Each commit must pass:** `pnpm lint` and `pnpm typecheck`
