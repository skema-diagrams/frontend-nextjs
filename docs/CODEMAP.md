# Codemap

<!-- codemap:generated -->
_Generated 2026-12-12 by `node .claude/skills/codemap-generator/scripts/codemap.mjs`. To find code, query — `node .claude/scripts/map.mjs <words>` (functions, classes, methods, routes, files; ~0.5k tokens) — rather than reading the detail files._
_Descriptions ending in "(auto)" are guesses: replace them with one real line (it is kept on the next run)._

## Apps

| App | Path | Stack | Files | Routes | Depends on | Detail |
|---|---|---|---|---|---|---|
| skema-diagram-generator | `./` | Next.js | 25 |  | — | below |

## Modules

| App | Module | Path | Responsibility | Depends on | Routes |
|---|---|---|---|---|---|
| skema-diagram-generator | app | `src/app/` | App Router pages (home, /draw, /erd) and the root layout with site metadata | components, providers, types | 3 |
| skema-diagram-generator | components | `src/components/` | (auto) | providers, lib |  |
| skema-diagram-generator | lib | `src/lib/` | (auto) | — |  |
| skema-diagram-generator | providers | `src/providers/` | (auto) | types, utils |  |
| skema-diagram-generator | types | `src/types/` | (auto) | — |  |
| skema-diagram-generator | utils | `src/utils/` | (auto) | types |  |

# App: skema-diagram-generator — `./` · Next.js

Source root: `src/` · 25 source files · 0 test files · 0 migrations · config: eslint.config.mjs, next.config.ts, postcss.config.mjs, tailwind.config.js

## Pages

| URL | File |
|---|---|
| `/` | `src/app/page.tsx` |
| `/draw` | `src/app/draw/page.jsx` |
| `/erd` | `src/app/erd/page.tsx` |

## Modules

### app — `src/app/`
Responsibility: App Router entry points: the home landing page, the root layout with metadata, and the /draw and /erd pages
Depends on: components, providers, types

- routes
  - `draw/page.jsx` — page /draw (auto)
  - `erd/page.tsx` — Eraser Page Component (auto)
  - `layout.tsx` — Root layout: site metadata, Open Graph/Twitter images, favicon and SVG icon links
  - `page.tsx` — Home landing page: lockup nav, hero with CTAs, banner preview, feature cards, footer
- components
  - `draw/DrawClient.tsx` — exports DrawClient (auto)

### components — `src/components/`
Responsibility: 9 components, 1 other (auto)
Depends on: lib, providers

- components
  - `draw/DrawIOEditor-backup.tsx` — exports DrawIOEditor (auto)
  - `draw/DrawIOEditor.tsx` — exports DrawIOEditor (auto)
  - `erd/CrowFootEdge.tsx` — CrowFootEdge Component (auto)
  - `erd/DSLPanel.tsx` — DSLPanel Component (auto)
  - `erd/ERDCanvas.tsx` — ERDCanvas Component (auto)
  - `erd/SyntaxHelpModal.tsx` — SyntaxHelpModal Component (auto)
  - `erd/TableNode.tsx` — TableNode Component (auto)
  - `erd/ThemeToggle.tsx` — ThemeToggle Component (auto)
  - `erd/TitleNode.tsx` — TitleNode Component (auto)
- other
  - `erd/flowConfig.ts` — Flow Configuration Module (auto)

### lib — `src/lib/`
Responsibility: 6 utils, 1 routes (auto)
Depends on: —

- routes
  - `erd/layout.ts` — Layout Module (auto)
- utils
  - `erd/layout-backup.ts` — Layout Module (auto)
  - `erd/lexer.ts` — Lexer Module (auto)
  - `erd/parser.ts` — Parser Module (auto)
  - `erd/sample.dsl.ts` — Sample DSL Module (auto)
  - `erd/theme.ts` — Theme Module (auto)
  - `erd/types.ts` — Types Module (auto)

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
