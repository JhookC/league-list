# AI Tools Used

## Claude Code (Anthropic)

**Tool:** [Claude Code](https://docs.anthropic.com/en/docs/claude-code) — Anthropic's CLI agent for software engineering tasks.

**Model:** Claude Opus 4.6

### How It Helped

- **Code scaffolding** — Generated the initial project structure, component boilerplate, and hook implementations based on my architectural direction.
- **Component generation** — Produced React components (Modal, BottomSheet, Dropdown, Carousel) from my specifications for behavior, props, and styling.
- **Iterative debugging** — Identified and fixed issues like Biome lint errors, duplicate React key warnings, and Unicode rendering bugs through back-and-forth iteration.
- **Responsive patterns** — Implemented the mobile bottom sheet with swipe-to-dismiss and the desktop modal with overlay click handling.
- **Commit workflow** — Helped structure clean, linear commits following Conventional Commits format.

### What I Directed

- All architecture decisions: feature-based folder structure, context-based state management, compound component patterns
- Tech stack selection: React 19, Vite 7, Tailwind v4, TanStack Query, Fuse.js, Biome
- UX decisions: dark mode with flash prevention, keyboard shortcuts, virtualized list, carousel interaction model
- Design system: CSS custom properties theme, responsive breakpoints, animation timing
- Feature prioritization: which extras to include and which to skip
- Code review: reviewed all generated output for correctness, naming, and consistency
