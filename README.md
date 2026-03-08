# League List

A single-page application that consumes the [TheSportsDB](https://www.thesportsdb.com/free_sports_api) API to display sports leagues with filtering, search, and season badge lookup.

[Live Demo](https://league-list.jhookc.net)

## Screenshots

### Desktop — Dark Mode
![Dark mode desktop view](docs/screenshots/dark-mode-desktop.png)

### Desktop — Light Mode
![Light mode desktop view](docs/screenshots/light-mode-desktop.png)

### Desktop — Badge Modal
![Badge modal on desktop](docs/screenshots/badge-modal-desktop.png)

### Mobile View
<img src="docs/screenshots/mobile-view.png" alt="Mobile view" width="390">

### Mobile — Badge Bottom Sheet
<img src="docs/screenshots/badge-bottom-sheet.png" alt="Badge bottom sheet on mobile" width="390">

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Lint and format with Biome |
| `pnpm typecheck` | Run TypeScript type checks |

## Tech Stack

- **React 19** with TypeScript 5.9
- **Vite 7** for bundling and HMR
- **Tailwind CSS v4** with CSS custom properties for theming
- **TanStack Query** for data fetching and caching
- **TanStack Virtual** for list virtualization
- **Fuse.js** for fuzzy search (lazy-loaded)
- **Biome** for linting and formatting

## Architecture

```
src/
  api/              # API client and query functions
  assets/icons/     # SVG icon components
  data/             # Sample data and mock enrichment
  features/
    badge/          # Season badge modal and bottom sheet
    carousel/       # Hero carousel with auto-rotation
    discovery/      # Recent wins ticker
    leagues/        # League list, filters, context, hooks
  shared/
    components/     # Button, Dropdown, Modal, BottomSheet, etc.
    hooks/          # useDebounce, useTheme, useMediaQuery, etc.
    constants.ts    # Shared constants
```

The app uses a **feature-based architecture** where each domain (badge, carousel, leagues) owns its components, hooks, and types. Shared UI primitives live in `shared/components`.

State flows through a centralized `LeagueContext` that composes three hooks: `useLeagues` (data fetching), `useLeagueFilters` (search, sort, sport filter), and `useFavorites` (localStorage persistence). This keeps the component tree clean — any component can access league state without prop drilling.

## Core Requirements

- **League list** — Fetches all leagues from TheSportsDB API and displays `strLeague`, `strSport`, and `strLeagueAlternate` in a card-based list.
- **Search** — Debounced text input with fuzzy matching via Fuse.js. Searches across league name, sport, and alternate name.
- **Sport filter** — Dropdown dynamically populated from the API response. Uses a compound component pattern for the dropdown.
- **Badge lookup** — Clicking a league calls the Season Badge API and displays the badge image in a modal (desktop) or bottom sheet (mobile).
- **Response caching** — TanStack Query caches all API responses with a 5-minute `staleTime` for live API data and `Infinity` for sample data.

## Extra Features

- **Dark mode** — Toggle between light and dark themes. Uses `useSyncExternalStore` to sync theme state across the app and an inline `<script>` in `index.html` to prevent flash of unstyled content. Respects system preference as default.
- **Favorites** — Star any league to save it. Persisted to `localStorage`. Filter to show favorites only.
- **Sort options** — Sort by popularity (default), A-Z, or Z-A.
- **Virtualized list** — Renders only visible rows using TanStack Virtual, keeping the DOM lightweight even with 500+ leagues.
- **Hero carousel** — Auto-rotating banner with sport imagery. Clicking a slide filters the list by that sport. Pauses on hover/focus for accessibility.
- **Recent wins ticker** — Animated marquee showing simulated recent wins, adding a bookmaker-platform feel.
- **Keyboard navigation** — `/` focuses search, arrow keys navigate the list, Enter opens a league.
- **Skeleton loading** — Shimmer placeholders shown while the API response loads.
- **Responsive layout** — Mobile-first design. Badge display adapts: swipeable bottom sheet on mobile, centered modal on desktop.
- **Error boundary** — Catches render errors with a fallback UI and retry action.
- **Data source toggle** — Switch between live API and sample data for offline development or demo purposes.
- **Non-blocking filters** — Sport filter updates wrapped in `useTransition` so the UI stays responsive during re-renders.
- **Lazy loading** — Badge modal and bottom sheet are code-split with `React.lazy` and loaded on demand.

## Design Decisions

**CSS custom properties over Tailwind tokens** — The theme system uses CSS variables (`--color-bg`, `--color-accent`, etc.) toggled via a `data-theme` attribute. This makes dark mode a simple attribute swap with zero runtime JS for style recalculation.

**Compound Dropdown** — The dropdown filter uses a compound component pattern (`Dropdown`, `Dropdown.Trigger`, `Dropdown.Menu`, `Dropdown.Option`) with shared context. This keeps the API flexible while encapsulating open/close logic and keyboard handling.

**Context over prop drilling** — Rather than threading filter state through multiple component layers, `LeagueContext` provides a single access point. The context value is memoized to prevent unnecessary re-renders.

**Fuse.js lazy-loaded** — Fuse.js is imported at module level but loaded asynchronously. The search input is usable immediately; fuzzy matching activates once the library loads. This keeps the initial bundle lean.

**Portal-based modals** — Both the Modal and BottomSheet render into a `#modal-root` portal, keeping them outside the main component tree for proper stacking context and scroll lock behavior.
