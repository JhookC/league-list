# Development Notes

## AI-Assisted Development

### Research Phase

Before writing any code, I used Claude Code to research bookmaker platforms and understand the domain. I ran multiple research agents in parallel to investigate:

1. **User journey mapping.** How bettors navigate league selection, where friction builds up, and what makes a platform feel fast vs. clunky.
2. **Pain points.** Users frequently revisit the same leagues but have no quick-access mechanism. Search is often too literal to handle partial or misspelled league names. Mobile experiences tend to be afterthoughts.
3. **Constraints and edge cases.** API rate limits from TheSportsDB, leagues with missing or inconsistent metadata, and sports with overlapping league names across regions.

This research directly shaped the feature set. The favorites system came from observing that repeat access to specific leagues is one of the most common user actions. Fuzzy search with Fuse.js came from seeing how often users misspell league names or search by partial terms. The mobile bottom sheet pattern came from studying how bookmaker apps handle detail views on small screens.

### Implementation Phase

With domain understanding in place, I wrote a detailed implementation plan before generating any code. This plan became the input for Claude Code, giving me control over architecture, feature scope, and implementation order rather than letting the AI make those decisions.

I ran Claude Code with auto-accept enabled for speed, but paused between each planned feature to review the output, verify behavior, adjust or polish as needed, and commit manually. All architectural decisions, tech stack choices, and UX patterns were mine. Claude Code executed them. When issues came up (Biome lint violations, duplicate React key warnings, Unicode rendering edge cases), I used iterative debugging to resolve them.

ChatGPT was used separately to generate the sport hero images (basketball, cricket, formula 1, soccer, UFC) displayed in the carousel, exported as WebP assets.

## Design Decisions

### Native `fetch` over Axios

Axios adds ~14KB to the bundle for features this app doesn't need: interceptors, request/response transforms, automatic JSON parsing for non-2xx responses. The native `fetch` API covers every requirement here. I wrapped it in a thin `apiFetch<T>` function that adds timeout enforcement via `AbortController`, typed error handling with a custom `ApiError` class, and response validation. Same developer ergonomics, zero dependency cost.

### Context API + TanStack Query over Redux

This app has two kinds of state: **server data** (leagues, badges from the API) and **UI state** (search term, active filters, sort order, theme). Redux would manage both in a single store, but that conflates concerns with fundamentally different lifecycles.

**TanStack Query** owns server state. It brings caching with configurable `staleTime`, background refetching, loading/error states, and conditional fetching (badges only load when a league is selected). Rebuilding this manually would mean writing cache invalidation logic, stale-while-revalidate patterns, and request deduplication from scratch.

**Context API** owns UI state through `LeagueContext`, which composes three hooks: `useLeagues` (data), `useLeagueFilters` (search/sort/filter), and `useFavorites` (localStorage persistence). The context value is memoized to prevent unnecessary re-renders. For an app with a single page and no deeply nested routing, Context provides the same developer experience as Redux without the boilerplate of actions, reducers, and selectors.

Zustand was a consideration since it's lighter than Redux and needs no provider. But with TanStack Query already handling server state, the remaining UI state is simple enough that Context handles it cleanly without adding another dependency.

### `useTransition` for Client-Side Filtering

All filtering, sorting, and search happens client-side against the full dataset in memory. With 500+ leagues, applying a sport filter or updating a fuzzy search triggers a re-render of the entire list, and on lower-end devices that can block the main thread long enough to make the UI feel unresponsive. Wrapping filter updates in `useTransition` marks them as non-urgent, so React keeps the input responsive and defers the expensive list re-render. The user sees their keystrokes immediately while the filtered results catch up in the background.

### TypeScript with Strict Mode

TypeScript is non-negotiable for any project beyond a prototype. Strict mode (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) catches entire categories of bugs at compile time: null reference errors, incorrect prop types, forgotten cases in union types. The `apiFetch<T>` generic, typed context values, and discriminated union types for sort options all rely on strict checking to provide meaningful guarantees.

### Biome over ESLint + Prettier

ESLint + Prettier is the standard combo, but it requires coordinating two tools with overlapping concerns, managing plugin compatibility, and maintaining separate config files. Biome replaces both with a single tool that lints and formats in one pass, runs significantly faster (written in Rust), and eliminates config drift between linter and formatter rules. For a solo project optimized for velocity, the simplicity wins.

### Tailwind CSS v4 with CSS Custom Properties

Tailwind's utility-first approach eliminates context-switching between component files and stylesheets. For theming, I used CSS custom properties (`--color-bg`, `--color-accent`, etc.) toggled via a `data-theme` attribute rather than Tailwind's built-in dark mode class strategy. Tailwind's `dark:` variant requires configuring `darkMode: 'class'` or `'selector'`, adding `dark:` prefixes throughout every component, and managing the class toggle. That's more setup and more verbose markup. CSS custom properties with a `data-theme` attribute were faster to implement: define the variables once, swap them with a single attribute change, zero runtime JS for style recalculation. Given the time constraint, this was the pragmatic choice. An inline `<script>` in `index.html` reads the stored preference before React hydrates, preventing flash of unstyled content.

### Sample Data Toggle

The free TheSportsDB API only returns 10 soccer leagues, all the same sport. That made it impossible to test acceptance criteria like filtering by sport, sorting across diverse datasets, or verifying how the UI handles 500+ items. I added a sample data source with enriched mock leagues spanning multiple sports and popularity scores. A toggle in the UI switches between live API and sample data, so every feature can be validated against a realistic dataset without hitting API limitations.

### Virtualized List for Performance

The API returns 500+ leagues. Rendering all of them as DOM nodes causes layout thrashing and sluggish scroll on lower-end devices. TanStack Virtual renders only the visible rows plus a small overscan buffer, keeping the DOM lightweight regardless of dataset size. The trade-off is added complexity in scroll handling and dynamic row height estimation, but for a list this large it's a clear win.

### Compound Dropdown Component

The easiest path would have been a single `<Dropdown options={[...]} />` with props for every customization point. The problem is that dropdowns touch too many concerns at once: trigger rendering, menu positioning, option styling, keyboard navigation, ARIA roles. A monolithic prop API turns into a junk drawer fast. You end up with `renderTrigger`, `renderOption`, `menuClassName`, `onKeyDown` overrides, and eventually a `shouldCloseOnSelect` escape hatch. I've inherited components like that and they're miserable to extend.

The compound pattern (`Dropdown.Trigger`, `Dropdown.Menu`, `Dropdown.Option`) avoids that by letting each piece own its own markup and behavior while sharing state through context. Render props solve a similar problem, but they nest deeply and obscure the DOM structure. Compound components read like the HTML they produce, which matters when you're debugging accessibility. Each sub-component colocates its ARIA role (`combobox`, `listbox`, `option`) with the element it describes, instead of mapping roles to children by index in some parent orchestrator.

### Specialized Button Variants

Most buttons in this app are either primary actions or icon-only toggles. Rather than writing `variant="primary"` everywhere and trusting that nobody passes `iconOnly` alongside `variant="secondary"`, I created thin wrappers (`PrimaryButton`, `SecondaryButton`, `IconButton`) that pre-bind the common config and narrow the type surface. `PrimaryButton` doesn't accept `variant` at all, so you can't misconfigure it.

They're three lines each and delegate entirely to the base `Button`, so there's no duplicated logic. If a new variant shows up, it's one more wrapper, not a fork of the ref-forwarding and styling machinery.

## What I'd Do Differently

**Add tests with Vitest.** Unit tests for the custom hooks (`useLeagueFilters`, `useFavorites`, `useDebounce`), integration tests for the filter pipeline, and component tests for the compound Dropdown. I prioritized shipping features within the time constraint, but a production app needs test coverage for confident refactoring. AI makes generating tests fast, but speed doesn't equal quality. AI-generated tests often assert implementation details rather than meaningful behavior, or produce false positives that give a false impression of coverage. Writing tests that actually catch regressions takes careful review and intentional design.

**Extract API layer into a service pattern.** The current `apiFetch` wrapper is functional but thin. A service layer with request/response interceptors, retry logic with exponential backoff, and centralized error mapping would scale better as endpoints grow.

**Add E2E tests with Playwright.** The search, filter, and badge lookup flow is the core user journey and a strong candidate for end-to-end coverage.

**Polish UI components.** The badge modal and bottom sheet resize during loading states and when no image is available. A fixed container size or reserved space would prevent layout shifts between the skeleton placeholder and the final content.

**Landscape mobile layout.** The current design is mobile friendly in portrait orientation. In landscape the UI doesn't break, but the league list becomes inaccessible due to scroll issues with the reduced viewport height. The virtualized list and surrounding layout would need adjustments to work properly in that orientation.

**Accessibility audit.** Keyboard navigation and ARIA attributes are in place, but a full audit with axe-core and screen reader testing would surface gaps I haven't caught manually.

## Further Reading

For more detail on the planning and design process, see the documents in `docs/`:

- [`implementation-plan.md`](docs/implementation-plan.md) — Step-by-step build plan used as input for Claude Code
- [`league-list-design.md`](docs/league-list-design.md) — Feature design and requirements breakdown
- [`style-guide.md`](docs/style-guide.md) — Design tokens, color system, and component styling conventions
