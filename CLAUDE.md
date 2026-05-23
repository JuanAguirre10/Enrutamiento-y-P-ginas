# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server on http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test suite is configured.

## Architecture

Next.js 16 App Router project (`src/app/`) demonstrating three rendering strategies side by side:

| Route | Strategy | Mechanism |
|---|---|---|
| `/rickandmorty` | SSG (Static Site Generation) | `cache: "force-cache"` |
| `/rickandmorty/[id]` | ISR | `next: { revalidate: 864000 }` (10 days) |
| `/rickandmorty/search` | CSR (Client-Side Rendering) | `'use client'` + `useEffect` |
| `/pokemon` | ISR | `next: { revalidate: 86400 }` (24h) |
| `/pokemon/[name]` | ISR + SSG pre-generation | `generateStaticParams` + `next: { revalidate: 86400 }` |

TypeScript interfaces for external APIs live in `src/types/` (`pokemon.ts`, `rickandmorty.ts`). Each section (`/pokemon`, `/rickandmorty`) has its own `layout.tsx` with a themed nav and background.

External image domains are allowlisted in `next.config.ts`: `raw.githubusercontent.com` and `rickandmortyapi.com`.

## Next.js 16 Breaking Changes

**Read `node_modules/next/dist/docs/` before writing any new code.** Key changes that differ from training data:

- **`fetch` is NOT cached by default.** Unlike Next.js 13–15, uncached fetches in server components will block rendering. Use `'use cache'` directive (new model) or the legacy `cache: "force-cache"` / `next: { revalidate: n }` options (still supported, used throughout this codebase).
- **`params` is a Promise.** In page and layout components, always `await` params: `const { id } = await params`. Destructuring directly from the prop will fail.
- **Partial Prerendering (PPR)** is the default rendering model when `cacheComponents: true` is set. This project does not currently enable it.
- **New caching model** uses `'use cache'` directive + `cacheLife()` from `next/cache`. The legacy `next: { revalidate }` approach still works and is what this codebase uses.
