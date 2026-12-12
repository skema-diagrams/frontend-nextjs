# Codemap

<!-- codemap:generated -->
_Generated 2026-12-12 by `node .claude/skills/codemap-generator/scripts/codemap.mjs`. To find code, query — `node .claude/scripts/map.mjs <words>` (functions, classes, methods, routes, files; ~0.5k tokens) — rather than reading the detail files._
_Descriptions ending in "(auto)" are guesses: replace them with one real line (it is kept on the next run)._

## Apps

| App | Path | Stack | Files | Routes | Depends on | Detail |
|---|---|---|---|---|---|---|
| skema-diagram-generator | `./` | Next.js | 32 |  | — | below |

## Modules

| App | Module | Path | Responsibility | Depends on | Routes |
|---|---|---|---|---|---|
| skema-diagram-generator | app | `src/app/` | App Router entry points: the home landing page, the root layout with metadata, and the /draw and /erd pages | lib, components, providers, types | 3 |
| skema-diagram-generator | components | `src/components/` | Interactive UI for the draw.io embed and the ERD designer: canvas, DSL panel, diagram nodes and edge, help modal, theme toggle | providers, lib |  |
| skema-diagram-generator | lib | `src/lib/` | ERD engine: DSL lexer and parser (with syntax errors), graph layout, themes, sample and template DSLs, site constants | — |  |
| skema-diagram-generator | providers | `src/providers/` | (auto) | types, utils |  |
| skema-diagram-generator | types | `src/types/` | (auto) | — |  |
| skema-diagram-generator | utils | `src/utils/` | (auto) | types |  |

# App: skema-diagram-generator — `./` · Next.js

Source root: `src/` · 32 source files · 1 test files · 0 migrations · config: playwright.config.ts, eslint.config.mjs, next.config.ts, postcss.config.mjs, tailwind.config.js

## Pages

| URL | File |
|---|---|
| `/` | `src/app/page.tsx` |
| `/draw` | `src/app/draw/page.jsx` |
| `/erd` | `src/app/erd/page.tsx` |

## Modules

### app — `src/app/`
Responsibility: App Router entry points: the home landing page, the root layout with metadata, and the /draw and /erd pages
Depends on: lib, components, providers, types

- routes
  - `draw/page.jsx` — /draw page: sets its metadata and renders the draw.io editor client
  - `erd/page.tsx` — /erd page: sets its metadata and renders the ERD designer
  - `error.tsx` — Runtime error page with a retry button and a link home
  - `layout.tsx` — Root layout: site metadata, Open Graph/Twitter images, favicon and SVG icon links
  - `not-found.tsx` — Branded 404 page with a link back to the home page
  - `page.tsx` — Home landing page: lockup nav, hero with CTAs, banner preview, feature cards, footer
- components
  - `draw/DrawClient.tsx` — Client wrapper that mounts the draw.io editor on the /draw page
  - `opengraph-image.tsx` — Generates the 1200x630 Open Graph and Twitter preview image
- other
  - `robots.ts` — Serves robots.txt: allows all crawlers and points them to the sitemap
  - `sitemap.ts` — Serves sitemap.xml listing the home, /erd and /draw pages

### components — `src/components/`
Responsibility: Interactive UI for the draw.io embed and the ERD designer: canvas, DSL panel, diagram nodes and edge, help modal, theme toggle
Depends on: lib, providers

- components
  - `draw/DrawIOEditor-backup.tsx` — Earlier draw.io editor version kept for reference; no page imports it
  - `draw/DrawIOEditor.tsx` — draw.io iframe editor; exchanges messages only with embed.diagrams.net
  - `erd/CrowFootEdge.tsx` — React Flow edge that draws crow's-foot relationship markers
  - `erd/DSLPanel.tsx` — DSL editor panel with the example template buttons and the parse-error alert
  - `erd/ERDCanvas.tsx` — Parses the DSL, builds the React Flow graph and handles PNG export
  - `erd/SyntaxHelpModal.tsx` — Modal with the DSL syntax reference
  - `erd/TableNode.tsx` — React Flow node that renders one entity as a table
  - `erd/ThemeToggle.tsx` — Light/dark theme switch for the ERD canvas
  - `erd/TitleNode.tsx` — React Flow node that renders the diagram title
- other
  - `erd/flowConfig.ts` — React Flow configuration shared by the ERD canvas

### lib — `src/lib/`
Responsibility: ERD engine: DSL lexer and parser (with syntax errors), graph layout, themes, sample and template DSLs, site constants
Depends on: —

- routes
  - `erd/layout.ts` — Computes ERD node positions with ELK.js
- utils
  - `erd/layout-backup.ts` — Earlier layout implementation kept for reference; not imported
  - `erd/lexer.ts` — Tokenizes ERD DSL text for the parser
  - `erd/parser.ts` — Parses DSL into entities and relationships; parseDSLWithErrors also returns syntax errors with line numbers
  - `erd/sample.dsl.ts` — Default sample DSL shown when the ERD page loads
  - `erd/templates.ts` — E-commerce, Blog and SaaS DSL templates for the one-click buttons
  - `erd/theme.ts` — ERD canvas color themes for light and dark mode
  - `erd/types.ts` — Shared types for the parsed schema, parse results and templates
  - `site.ts` — Canonical site URL, name and SEO copy used by metadata, robots and sitemap

### providers — `src/providers/`
Responsibility: 1 components (auto)
Depends on: types, utils

- components
  - `ThemeProvider.tsx` — exports ThemeProvider, useTheme (auto)

### types — `src/types/`
Responsibility: 1 types (auto)
Depends on: —

- types
  - `theme-types.ts` — exports ThemeMode, Theme, ThemeMap (auto)

### utils — `src/utils/`
Responsibility: 1 utils (auto)
Depends on: types

- utils
  - `themeUtils.ts` — Utility functions for theme management with timezone support (auto)
