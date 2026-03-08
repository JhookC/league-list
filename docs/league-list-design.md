# Sports League List — Design Document

> Sporty Group — Frontend Engineer Assessment
>
> **Companion doc:** [Style Guide](./style-guide.md) — colors, typography, spacing, shadows, component tokens, animations (light/dark themes)

---

## Table of Contents

1. [Product Context](#1-product-context)
2. [Tech Stack](#2-tech-stack)
3. [Architecture](#3-architecture)
4. [Component Tree & State Management](#4-component-tree--state-management)
5. [Custom Hooks & API Layer](#5-custom-hooks--api-layer)
6. [Data Source Toggle](#6-data-source-toggle)
7. [Smart Search](#7-smart-search)
8. [Hero Carousel](#8-hero-carousel)
9. [Error Handling, Loading & Edge Cases](#9-error-handling-loading--edge-cases)
10. [List Virtualization](#10-list-virtualization)
11. [Performance & Web Vitals](#11-performance--web-vitals)
12. [Animation & Micro-interactions](#12-animation--micro-interactions)
13. [Accessibility](#13-accessibility)
14. [Testing Strategy](#14-testing-strategy)
15. [Wireframes](#15-wireframes)
16. [File Structure](#16-file-structure)
17. [Beyond the Assignment](#17-beyond-the-assignment)
18. [Tooling Decisions & Trade-offs](#18-tooling-decisions--trade-offs)

---

## 1. Product Context

This component simulates a **league discovery and navigation** interface for a bookmaker platform. Before a user can place a bet, they must find the league, then find the match, then place the bet. This component is the **entry point of that funnel.** Every millisecond of friction between "I want to bet" and "I found the league" is lost revenue.

### Who uses this and how

The **returning bettor** knows what they want — they open the app, type "EPL", and expect instant results even with a typo. Search is their path. Speed is everything. Favorites exist so they don't have to search the same leagues every session.

The **casual explorer** doesn't have a league in mind. They filter by sport, scan the list, and click what catches their eye. The carousel showcases sports to guide them. The sport dropdown narrows the field. Card design and alternate names ("EPL, England") help them recognize leagues they've heard of but don't follow.

Both users expect the badge modal to confirm the current season — critical context for outright and futures bets.

### Each feature maps to a real user need

| Feature | User Need |
|---------|-----------|
| League list | Scan available markets. Alternate names aid recognition. |
| Search | Find a known league instantly. Typo tolerance prevents dead ends. |
| Sport dropdown | Browse within a sport category. Discover new leagues. |
| Badge on click | Confirm which season's market is active before betting. |
| Caching | Navigate back and forth without re-fetching. The app should feel instant. |
| Favorites | Don't make me search for the same league every session. |
| Recent wins ticker | Social proof — seeing others win builds engagement and urgency. |

### Constraints

- The free-tier All Leagues API returns only 10 Soccer leagues. A sample dataset (~500 leagues, 8+ sports) is included to demonstrate the app at scale and validate multi-sport filtering, virtualization, and search performance.
- Design decisions are open-ended — this document captures the rationale behind each choice.

---

## 2. Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | React 19 (TypeScript strict) | Latest stable. `use()` hook, ref-as-prop, improved Suspense. |
| Build | Vite | Fast dev experience, modern defaults, native ESM. |
| Data fetching | TanStack Query v5 | Built-in caching (satisfies the caching requirement), loading/error states, stale-while-revalidate. |
| HTTP client | Native `fetch` | No unnecessary dependencies — fetch is standard in all modern browsers. |
| Fuzzy search | Fuse.js | Lightweight (~5KB gzip), handles typos, order-independent, multi-field. |
| Virtualization | @tanstack/react-virtual | Same ecosystem as TanStack Query, hook-based, lightweight. |
| Styling | Tailwind CSS v4 | Rapid responsive development, automatic purging, consistent design tokens. |
| Testing | Vitest + React Testing Library | Fast, co-located tests, user-behavior focused. |
| API mocking | MSW (Mock Service Worker) | Network-level interception. More realistic than module mocks. |
| Linting | Biome | Single tool for lint + format. 100x faster than ESLint+Prettier. Minimal config. |

---

## 3. Architecture

**Feature-Sliced Architecture** — modules organized by feature, not by file type.

Each feature is self-contained with its own components, hooks, and types. Shared components are reusable across features. This structure scales to production without reorganization.

```
src/
  api/              # API client and endpoint functions
  assets/           # Carousel images (.webp) and SVG icon components
  data/             # Sample dataset + league enrichment for demo mode
  features/
    badge/          # Badge modal/bottom sheet and image display
    carousel/       # Hero carousel with sport showcases
    discovery/      # RecentWinsTicker — animated scrolling ticker
    leagues/        # League list, filtering, favorites, context provider
  shared/           # Reusable components (Button, Modal, BottomSheet, Dropdown) and hooks
  mocks/            # MSW handlers for API interception
```

---

## 4. Component Tree & State Management

```
<App>
  <QueryClientProvider>
    <ErrorBoundary fallback={<ErrorFallback />}>
      <LeagueProvider>
        <main>
          <Header />
            <DataSourceToggle />
            <ThemeToggle />
          <HeroCarousel />
          <RecentWinsTicker />
          <LeagueFilters>
            <SearchInput />
            <SportDropdown />
            <SortDropdown />
            <FavoritesToggle />
          </LeagueFilters>
          <LeagueList>
            <LeagueCard />  (virtualized)
            ...
          </LeagueList>

          {/* Rendered via React Portal */}
          <BadgeModal />        (desktop: centered overlay)
          <BadgeBottomSheet />  (mobile: bottom sheet)
        </main>
      </LeagueProvider>
    </ErrorBoundary>
  </QueryClientProvider>
</App>
```

### State Management — React Context + Hooks

| State | Where | Why |
|-------|-------|-----|
| League data | TanStack Query cache | Server state belongs in the cache, not React state. |
| Badge data | TanStack Query cache (keyed by league ID) | Auto-cached per league. |
| Search input | `useState` (immediate value) via Context | Keeps the input responsive. |
| Deferred search | `useState` wrapped in `startTransition` | List re-render deferred as low priority. |
| Selected sport | `useState` wrapped in `startTransition` | Same — deferred filtering. |
| Sort option | `useState<SortOption>` via Context | Popular, A-Z, Z-A sorting. |
| Selected league | `useState` in Context | Controls which modal is open. |
| Modal open/close | Derived: `selectedLeague !== null` | No separate boolean — derived state, not duplicated. |
| Data source | `useState<"api" \| "sample">` via Context | Toggles between live API and sample data. |
| Favorites | `useState` + `localStorage` sync | Persisted across sessions. |
| Show favorites only | `boolean` toggle in Context | Filters list to favorited leagues. |
| `isPending` | from `useTransition` | Drives subtle loading indicator during filter transitions. |
| Theme | `useState<"light" \| "dark">` + `localStorage` sync | User preference persisted across sessions. Initializes from `prefers-color-scheme`, then localStorage override. Sets `data-theme` on `<html>`. |

`LeagueProvider` (React Context) centralizes league state — data source, filters, sorting, favorites, and selected league. No Redux or Zustand needed, but Context provides a clean single source of truth for the league feature.

> **Visual Design:** All colors, typography, spacing, shadows, and component tokens are defined in the [Style Guide](./style-guide.md). The style guide defines a dual-theme (light/dark) CSS custom property system consumed by Tailwind v4.

---

## 5. Custom Hooks & API Layer

### API Client (`src/api/client.ts`)

Thin wrapper around native `fetch`:
- Base URL configuration
- JSON parsing
- Error normalization (HTTP errors converted to typed `ApiError`)

### API Functions (`src/api/leagues.ts`)

```
fetchAllLeagues()                    → Promise<League[]>
fetchSeasonBadges(leagueId: string)  → Promise<SeasonBadge[]>
```

### Custom Hooks

| Hook | Location | Responsibility | Returns |
|------|----------|---------------|---------|
| `useLeagues(source)` | `features/leagues/hooks/` | Fetches leagues via TanStack Query or returns sample data. `staleTime: Infinity` for static data. | `{ leagues, isPending, error }` |
| `useSeasonBadge(leagueId)` | `features/badge/hooks/` | Fetches badge for a league. `enabled` only when `leagueId` is truthy. Cached per league. | `{ badgeUrl, isPending, error }` |
| `useLeagueFilters(leagues, favoriteIds?)` | `features/leagues/hooks/` | Applies fuzzy search + sport filter + sorting with `useTransition`. Derives available sports from data. | `{ filtered, sports, searchInput, setSearch, selectedSport, setSport, isPending, sortBy, setSortBy, showFavoritesOnly, toggleFavoritesOnly }` |
| `useFavorites()` | `features/leagues/hooks/` | Manages favorite leagues in localStorage. | `{ favorites, toggle, isFavorite }` |
| `useCarousel(totalSlides, interval)` | `features/carousel/hooks/` | Auto-advancing carousel with pause-on-hover. | `{ current, goTo, pause, resume }` |
| `useDebounce(value, ms)` | `shared/hooks/` | Generic debounce (300ms) for search input. | Debounced value |
| `useLocalStorage` | `shared/hooks/` | Generic localStorage read/write utilities. | `readStorage(key, fallback)`, `writeStorage(key, value)` |
| `useMediaQuery(query)` | `shared/hooks/` | Responsive breakpoint detection. | `boolean` |
| `useModalBehavior(onClose)` | `shared/hooks/` | Shared modal/sheet behavior — overlay click handling, panel ref. | `{ panelRef, handleOverlayClick }` |
| `useTheme()` | `shared/hooks/` | Manages light/dark theme. Reads `localStorage` and `prefers-color-scheme`. Sets `data-theme` on `<html>`. | `{ theme, toggleTheme, setTheme }` |

### LeagueContext (`features/leagues/context/LeagueContext.tsx`)

Centralized provider that composes `useLeagues`, `useLeagueFilters`, `useFavorites`, and league enrichment (`mockLeagueDetails.ts`) into a single context. Components consume via `useLeagueContext()` hook.

### TanStack Query Configuration

- `staleTime: Infinity` for leagues (static data, fetch once per session)
- `staleTime: 5 * 60 * 1000` for badges (cache 5 minutes per league)
- `enabled: !!leagueId` for badge query (don't fetch until a league is selected)
- `retry: 2` with exponential backoff

---

## 6. Data Source Toggle

**Problem:** The free API returns only 10 Soccer leagues. This limits the ability to demonstrate multi-sport filtering, virtualization, and search performance.

**Solution:** A toggle between "Live API" and "Sample Data" with ~500 leagues across 8+ sports.

| Piece | Detail |
|-------|--------|
| Toggle UI | Switch/chip group in the header: "Live API" / "Sample Data" |
| Sample data | `src/data/sampleLeagues.ts` — ~500 leagues across Soccer, Basketball, Motorsport, Baseball, Ice Hockey, Tennis, MMA, Cricket |
| League enrichment | `src/data/mockLeagueDetails.ts` — adds sport icons, popularity scores, descriptions, featured flags |
| Shape | Exact same `League` type: `idLeague`, `strLeague`, `strSport`, `strLeagueAlternate`. Enriched to `LeagueWithMeta` with additional fields. |
| Hook | `useLeagues(source)` — when `"sample"`, returns static data instead of fetching |
| Badge | Sample leagues use mock badge data since the real Badge API only works with real IDs |

**Why this matters:**
- Demonstrates the app works at scale, not just with 10 items
- Multi-sport dropdown actually functions
- `useTransition` and virtualization become visibly valuable
- The toggle proves the UI layer is fully decoupled from the data source

---

## 7. Smart Search

### Requirements

- Debounced input (300ms) to avoid excessive re-renders
- Case-insensitive
- Typo-tolerant (fuzzy matching)
- Order-independent ("league premier" matches "English Premier League")
- Searches across all displayed fields: `strLeague`, `strSport`, `strLeagueAlternate`

### Fuse.js Configuration

| Config | Value | Why |
|--------|-------|-----|
| `threshold` | `0.4` | Allows typos without being too loose |
| `keys` | `['strLeague', 'strSport', 'strLeagueAlternate']` | Search all visible fields |
| `ignoreLocation` | `true` | Match anywhere in the string |
| `shouldSort` | `true` | Best matches first |
| `minMatchCharLength` | `2` | Don't search on single characters |

### Search Examples

| Input | Matches | Why |
|-------|---------|-----|
| `"premire"` | English Premier League | Typo tolerance |
| `"nba basketball"` | NBA | Order-independent, cross-field |
| `"BUNDESLIGA"` | German Bundesliga | Case-insensitive |
| `"epl"` | English Premier League | Matches via `strLeagueAlternate` |

### Implementation

Fuse.js is dynamically imported (not in the critical bundle). The index is memoized and only recreated when the leagues array changes.

---

## 8. Hero Carousel

A horizontally-scrolling carousel at the top of the page showcasing featured sports with AI-generated illustrations and a "pop out" visual effect.

### Slides

| Slide | Sport | Headline |
|-------|-------|----------|
| 1 | Soccer | "Premier League — Season 2025-26" |
| 2 | Basketball | "NBA — The Road to Finals" |
| 3 | Motorsport | "Formula 1 — Speed Awaits" |
| 4 | MMA | "UFC — Fight Night" |
| 5 | Cricket | "IPL — Cricket Fever" |

### Behavior

- Auto-advances every 5 seconds
- Dot indicators at bottom
- Swipe support on mobile (touch events)
- Pauses on hover/touch
- Clicking a card filters the league list to that sport
- No carousel library — custom `useCarousel` hook

### Pop-Out Effect

The hero image overflows its card container, creating a "popping out" visual. Uses sport-themed gradient backgrounds per the [Style Guide §9](./style-guide.md#9-sport-colors).

```css
.hero-card {
  position: relative;
  overflow: visible;
  border-radius: var(--radius-lg);
}
.hero-image {
  position: absolute;
  right: -20px;
  bottom: 0;
  transform: translateY(-15%);
  z-index: 2;
  filter: drop-shadow(0 4px 20px rgba(0,0,0,0.5));
}
```

### Image Sourcing

AI-generated sport illustrations (DALL-E). Zero licensing risk.

---

## 9. Error Handling, Loading & Edge Cases

| Scenario | Handling |
|----------|----------|
| API fetch fails | `ErrorBoundary` catches render errors. TanStack Query `error` state drives inline error UI with retry button. |
| Network offline | TanStack Query pauses refetches. Subtle banner: "You're offline — showing cached data." |
| Empty search results | Empty state with message: "No leagues match your search." Clear filters button. Subtle fade-in animation. |
| Badge API fails | Modal shows error state with retry. Doesn't crash the app. |
| Badge image fails | `<img onError>` fallback to a placeholder icon. |
| Slow network | Skeleton loaders for the league list. Spinner inside the badge modal. |
| No sport options | Dropdown disabled or hidden if only 1 sport in data. |

### Loading State Hierarchy

1. Initial load: Full skeleton grid (3-4 shimmer cards)
2. Filter change: `isPending` from `useTransition` → subtle opacity reduction
3. Badge fetch: Spinner inside modal
4. Image load: Blur (10px) → sharp reveal via CSS filter transition

---

## 10. List Virtualization

With 500+ sample leagues, rendering all DOM nodes is wasteful. Virtualization only renders visible rows.

| Aspect | Detail |
|--------|--------|
| Library | `@tanstack/react-virtual` |
| Activation | Always active (works fine with 10 items too) |
| Row height | Fixed estimate (~80px per card), `estimateSize` callback |
| Overscan | 5 rows above/below viewport |
| Container | Scrollable `<div>` with `calc(100vh - header - filters)` height |

Filtering performance (`useTransition`) and rendering performance (virtualization) are separate concerns. `useTransition` keeps the input responsive during filter computation. Virtualization keeps the DOM lean during rendering.

---

## 11. Performance & Web Vitals

### Image Optimization

| Technique | Implementation | Impact |
|-----------|---------------|--------|
| Lazy loading | `loading="lazy"` on badge images | Reduces initial payload |
| Blur-to-sharp reveal | CSS `filter: blur(10px)` during load, transitions to sharp on load | Smooth perceived loading |
| `decoding="async"` | On badge images | Avoids blocking main thread |
| Error fallback | `onError` handler renders `ImagePlaceholderIcon` SVG | Graceful image failures |
| WebP carousel images | Static `.webp` imports for hero carousel slides | Smaller file sizes |

### Core Web Vitals Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| **LCP** < 2.5s | Hero carousel images are local `.webp` assets bundled by Vite — no network fetch or CDN preconnect needed. |
| **INP** < 200ms | `useTransition` for filtering. Virtualization prevents long DOM updates. Lightweight event handlers. |
| **CLS** < 0.1 | Fixed `aspect-ratio` on images. Skeleton loaders match final dimensions. System font stack (no FOIT). |

### Network Optimization

Preconnect hints for the league/badge API (used in Live API mode):

```html
<link rel="preconnect" href="https://www.thesportsdb.com" />
<link rel="dns-prefetch" href="https://www.thesportsdb.com" />
```

### Bundle Optimization

| Technique | Implementation | Impact |
|-----------|---------------|--------|
| Code splitting | `React.lazy()` for `BadgeModal` | Modal code not in initial bundle |
| Dynamic import | Fuse.js loaded after initial render | ~5KB out of critical path |
| Dynamic import | Sample data loaded only when toggled | 500-item dataset not loaded by default |
| Tailwind purge | v4 automatic — ships only used classes | CSS < 10KB gzip |
| Tree shaking | Vite handles automatically | Smaller JS bundles |

### Rendering Performance

| Technique | Where |
|-----------|-------|
| `React.memo` | `LeagueCard` — prevents re-render when card data unchanged |
| `useMemo` | Fuse.js index creation — reindex only when leagues change |
| `useCallback` | Event handlers passed to cards — stable references |
| `content-visibility: auto` | Sections below the fold |

### Constants (`src/shared/constants.ts`)

Centralized configuration values:

| Constant | Value | Purpose |
|----------|-------|---------|
| `ROW_HEIGHT` | 48 | Virtual list row height |
| `OVERSCAN` | 8 | Virtual scroller overscan rows |
| `CAROUSEL_INTERVAL_MS` | 5000 | Carousel auto-rotation interval |
| `SWIPE_THRESHOLD` | 100 | Bottom sheet swipe dismiss threshold |
| `MOBILE_BREAKPOINT` | `"(max-width: 767px)"` | Responsive breakpoint for `useMediaQuery` |
| `STORAGE_KEY_THEME` | `"theme"` | localStorage key for theme preference |
| `STORAGE_KEY_FAVORITES` | `"league-list-favorites"` | localStorage key for favorite leagues |

---

## 12. Animation & Micro-interactions

> All timing tokens, component animations, easing curves, and motion preferences are defined in the [Style Guide §10](./style-guide.md#10-motion--animation).

### Animations

| Animation | Duration | Easing | Purpose |
|-----------|----------|--------|---------|
| `animate-ticker` | 60s linear infinite | linear | Infinite horizontal scroll for RecentWinsTicker |
| `animate-modal-enter` | `var(--duration-normal)` | `var(--ease-out)` | Scale 0.95→1 + fade for modal entrance |
| `animate-overlay-fade` | `var(--duration-normal)` | ease | Backdrop fade-in for modal/bottom sheet |
| `animate-star-pop` | `var(--duration-slow)` | `var(--ease-spring)` | Bouncy scale+rotate on favorite toggle |
| `animate-shimmer` | 1.5s linear infinite | linear | Skeleton loader shimmer |

### Easing & Duration Tokens

| Token | Value |
|-------|-------|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| `--duration-fast` | 150ms |
| `--duration-normal` | 200ms |
| `--duration-slow` | 300ms |
| `--duration-carousel` | 600ms |

Key principles:

- `prefers-reduced-motion` respected — all animations collapse to 0.01ms
- `useTransition` opacity crossfade for filter changes
- Carousel slides use opacity + translateX transitions (600ms)
- No staggered list entry animation

---

## 13. Accessibility

| Feature | Implementation |
|---------|---------------|
| Results count | `aria-live="polite"` on "Showing X of Y leagues" |
| Keyboard navigation | Tab through cards, Enter to open modal, Escape to close |
| Modal focus trap | Focus stays inside modal when open. Escape closes. |
| `aria-label` | On search input and sport dropdown |
| Semantic HTML | `<main>`, `<header>`, `<section>`, `<dialog>` for modals |
| Modal rendering | React Portal to `#modal-root` — `aria-modal="true"` |
| `prefers-reduced-motion` | All animations respect OS-level motion preferences |
| Touch targets | Minimum 48px on mobile |
| Keyboard shortcuts | `/` focus search, `↑↓` navigate, `Enter` select, `Esc` close |

---

## 14. Testing Strategy

Test infrastructure is configured but test files are not included in the current build:

| Piece | Status |
|-------|--------|
| Vitest + React Testing Library | Configured in `vite.config.ts` |
| MSW (Mock Service Worker) | Handlers defined in `src/mocks/` for API interception |
| Test setup | `src/test/setup.ts` — `@testing-library/jest-dom` matchers, cleanup hooks |
| Test files | Not present |

---

## 15. Wireframes

### Desktop (1280px+)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  SportsDB Leagues                              [Live API] [Sample Data]     │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │                                        ┌──────────┐                   │  │
│  │   SOCCER                               │  player  │ ← AI cutout      │  │
│  │   Premier League                       │  image   │   overflow:       │  │
│  │   2025-26 Season                       │  (pop    │   visible         │  │
│  │                                        │   out)   │                   │  │
│  │   gradient background                  └──────────┘                   │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│    ● ○ ○ ○ ○     auto-advance 5s, pause on hover, click filters by sport   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────────┐│
│  │ 🏆 Jake W. won $450 on Premier League · Sarah M. won $1,200 on NBA ···  ││
│  └──────────────────────────────────────────────────────────────────────────┘│
│    ← infinite scrolling ticker (60s loop)                                    │
│                                                                              │
│  ┌────────────────────┐ ┌────────────┐ ┌──────────┐ ┌──────────┐ [★ Favs] │
│  │ Search leagues...   │ │ All Sports▾│ │ Popular ▾│ │          │           │
│  │  fuzzy + debounce   │ └────────────┘ └──────────┘ └──────────┘           │
│  └────────────────────┘                                                      │
│                                                                              │
│  Showing 147 of 500 leagues                                                  │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────────┐│
│  │ ⚽  English Premier League   EPL, England                [Soccer]   ⭐  ││
│  ├──────────────────────────────────────────────────────────────────────────┤│
│  │ 🏀  NBA   National Basketball Assoc.                 [Basketball]   ☆  ││
│  ├──────────────────────────────────────────────────────────────────────────┤│
│  │ ⚽  German Bundesliga   Fußball-Bundesliga               [Soccer]   ⭐  ││
│  ├──────────────────────────────────────────────────────────────────────────┤│
│  │ 🥊  UFC   Ultimate Fighting Champ.                          [MMA]   ☆  ││
│  ├──────────────────────────────────────────────────────────────────────────┤│
│  │    @tanstack/react-virtual — ~10 DOM nodes, 493 more virtualized       ││
│  └──────────────────────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────────────────┘
```

### Mobile (375px)

```
┌──────────────────────────────┐
│  SportsDB        [API][Smpl] │
├──────────────────────────────┤
│                              │
│  ┌────────────────────────┐  │
│  │              ┌───────┐ │  │
│  │  SOCCER      │ cutout│ │  │
│  │  Premier     │ (pop  │ │  │
│  │  League      │  out) │ │  │
│  │  2025-26     └───────┘ │  │
│  │  ━━━━━━━━━  ● ○ ○ ○ ○ │  │
│  └────────────────────────┘  │
│     ← swipe to navigate →   │
│                              │
│  ┌──────────────────────────┐│
│  │ 🏆 Jake W. $450 · ···   ││
│  └──────────────────────────┘│
│    ← ticker scrolls →       │
│                              │
│  ┌──────────────────────────┐│
│  │ Search leagues...        ││
│  └──────────────────────────┘│
│  ┌──────────────────────────┐│
│  │ All Sports             ▾ ││
│  └──────────────────────────┘│
│  ┌──────────────────────────┐│
│  │ Popular               ▾ ││
│  └──────────────────────────┘│
│  [★ Favorites]               │
│                              │
│  147 of 500 leagues          │
│                              │
│  ┌──────────────────────────┐│
│  │▌English Premier League   ││
│  │ EPL, England             ││
│  │              [Soccer]    ││
│  └──────────────────────────┘│
│  ┌──────────────────────────┐│
│  │ NBA                      ││
│  │ National Basketball      ││
│  │              [Basketball] ││
│  └──────────────────────────┘│
│  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐│
│  │  virtualized scroll     ││
│  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘│
│  48px min tap targets        │
└──────────────────────────────┘
```

### Badge Modal

```
Desktop: centered overlay          Mobile: bottom sheet (portal)
┌──────────────────────────┐      ┌──────────────────────┐
│                          │      │                      │
│   ┌──────────────────┐   │      │  ────── (drag bar)   │
│   │ Premier League ✕ │   │      │                      │
│   │                  │   │      │  Premier League    ✕  │
│   │ ┌──────────────┐ │   │      │                      │
│   │ │ Season Badge │ │   │      │  ┌────────────────┐  │
│   │ │ Image        │ │   │      │  │ Season Badge   │  │
│   │ │              │ │   │      │  │ Image          │  │
│   │ └──────────────┘ │   │      │  └────────────────┘  │
│   │                  │   │      │                      │
│   │ Season: 2025-26  │   │      │  Season: 2025-2026   │
│   │ Sport: Soccer    │   │      │  Sport: Soccer       │
│   │ Alt: EPL, England│   │      │                      │
│   │                  │   │      │  swipe down to close │
│   │ Esc to close     │   │      └──────────────────────┘
│   │ focus-trapped    │   │
│   └──────────────────┘   │
│                          │
└──────────────────────────┘
```

### Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| Mobile (<640px) | Single column, stacked filters, horizontal scroll favorites, bottom sheet modal, swipe carousel |
| Tablet (640-1024px) | Single column cards, inline filters, centered modal, touch + keyboard |
| Desktop (1024px+) | Single-column list rows, inline filters, keyboard shortcuts, centered modal overlay, hover states |

---

## 16. File Structure

```
league-list/
├── public/
├── src/
│   ├── api/
│   │   ├── client.ts                  # Fetch wrapper, error types
│   │   └── leagues.ts                 # fetchAllLeagues, fetchSeasonBadges
│   ├── assets/
│   │   ├── carousel/                  # AI-generated sport illustrations (.webp)
│   │   │   ├── basketball.webp
│   │   │   ├── cricket.webp
│   │   │   ├── formula1.webp
│   │   │   ├── soccer.webp
│   │   │   └── ufc.webp
│   │   └── icons/                     # SVG icon components
│   │       ├── index.ts               # Barrel export
│   │       ├── CloseIcon.tsx
│   │       ├── ImagePlaceholderIcon.tsx
│   │       ├── MoonIcon.tsx
│   │       ├── StarIcon.tsx
│   │       └── SunIcon.tsx
│   ├── data/
│   │   ├── sampleLeagues.ts           # ~500 mock leagues across 8+ sports
│   │   └── mockLeagueDetails.ts       # League enrichment: sport icons, popularity, descriptions
│   ├── features/
│   │   ├── badge/
│   │   │   ├── components/
│   │   │   │   ├── BadgeContent.tsx    # Shared content between modal and bottom sheet
│   │   │   │   ├── BadgeImage.tsx      # Image with blur-to-sharp loading + error fallback
│   │   │   │   ├── BadgeModal.tsx      # Desktop: centered overlay
│   │   │   │   ├── BadgeBottomSheet.tsx # Mobile: swipeable bottom sheet
│   │   │   │   └── CloseButton.tsx    # Reusable close button
│   │   │   ├── hooks/
│   │   │   │   └── useSeasonBadge.ts
│   │   │   └── types.ts
│   │   ├── carousel/
│   │   │   ├── components/
│   │   │   │   ├── HeroCarousel.tsx
│   │   │   │   └── CarouselSlide.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useCarousel.ts
│   │   │   └── data.ts                # Slide content, gradients, image references
│   │   ├── discovery/
│   │   │   ├── components/
│   │   │   │   └── RecentWinsTicker.tsx # Infinite scrolling ticker with mock wins
│   │   │   └── data.ts                # 18 recent win entries
│   │   └── leagues/
│   │       ├── components/
│   │       │   ├── LeagueList.tsx      # Virtualized list with skeleton + empty states
│   │       │   ├── LeagueCard.tsx      # Card with sport icon, favorite star, alternate name
│   │       │   └── LeagueFilters.tsx   # Search, sport dropdown, sort dropdown, favorites toggle
│   │       ├── context/
│   │       │   └── LeagueContext.tsx   # LeagueProvider + useLeagueContext hook
│   │       ├── hooks/
│   │       │   ├── useLeagues.ts
│   │       │   ├── useLeagueFilters.ts
│   │       │   └── useFavorites.ts
│   │       └── types.ts
│   ├── shared/
│   │   ├── components/
│   │   │   ├── Button.tsx             # Button, PrimaryButton, SecondaryButton, IconButton
│   │   │   ├── BottomSheet.tsx        # Portal-based, swipe-to-dismiss, drag bar
│   │   │   ├── Modal.tsx              # Portal-based, scale+fade enter, click-outside dismiss
│   │   │   ├── SearchInput.tsx
│   │   │   ├── Skeleton.tsx           # Shimmer animation loader
│   │   │   ├── DataSourceToggle.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── ErrorFallback.tsx
│   │   │   └── Dropdown/             # Compound component pattern
│   │   │       ├── index.ts           # Barrel export
│   │   │       ├── Dropdown.tsx       # Root component
│   │   │       ├── DropdownContext.ts  # Shared state context
│   │   │       ├── DropdownTrigger.tsx
│   │   │       ├── DropdownMenu.tsx
│   │   │       └── DropdownOption.tsx
│   │   ├── hooks/
│   │   │   ├── useDebounce.ts
│   │   │   ├── useLocalStorage.ts     # Generic localStorage read/write
│   │   │   ├── useMediaQuery.ts       # Responsive breakpoint detection
│   │   │   ├── useModalBehavior.ts    # Shared modal/sheet behavior
│   │   │   └── useTheme.ts
│   │   └── constants.ts               # Layout, carousel, API, storage key constants
│   ├── mocks/
│   │   ├── handlers.ts                # MSW request handlers
│   │   └── server.ts                  # MSW server setup
│   ├── test/
│   │   └── setup.ts                   # Vitest + @testing-library/jest-dom setup
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                       # Tailwind imports + CSS custom properties + animations
├── biome.json
├── tsconfig.json
├── vite.config.ts
├── package.json
└── README.md                           # Setup instructions
```

---

## 17. Beyond the Assignment

Features included that go beyond the base requirements:

| Feature | User Value |
|---------|-----------|
| **Favorites (localStorage)** | Returning bettors shouldn't search for the same league every session. |
| **Recent wins ticker** | Social proof — animated scrolling ticker showing mock betting wins builds engagement. |
| **Sorting (Popular / A-Z / Z-A)** | Users can organize leagues by popularity or alphabetically. |
| **Light/dark theme toggle** | Respects system preference, user-overridable. Reduces eye strain for different contexts. |
| **Keyboard navigation** | Power users (heavy bettors) value speed. Shortcuts reduce time-to-bet. |
| **Skeleton loading** | Prevents CLS, sets user expectations. |
| **Hero carousel** | Sport showcasing with visual polish. Clicking filters the list. |
| **Data source toggle** | Demonstrates the app at scale. Proves architecture beyond 10 items. |
| **League enrichment** | Mock popularity scores, sport icons, and descriptions add realism to sample data. |
| **Compound Dropdown** | Reusable compound component pattern with context, keyboard nav, and composable parts. |
| **Shared Modal/BottomSheet** | Responsive badge display — modal on desktop, swipeable bottom sheet on mobile. |
