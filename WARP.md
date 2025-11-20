# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview
A Next.js 16 application for a professional Tetris league website (PTL - Pro Tetris League). Features team standings, match scores, player statistics, and live game viewing capabilities. Built with React 19, TypeScript, and Tailwind CSS v4.

## Development Commands

### Starting Development
```bash
npm run dev
```
Starts the Next.js development server on http://localhost:3000 with hot reload enabled.

### Building for Production
```bash
npm run build
```
Creates an optimized production build. Check `.next/` directory for output.

### Production Server
```bash
npm run start
```
Runs the production server (must run `npm run build` first).

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality. Configuration uses Next.js's core-web-vitals and TypeScript presets.

## Architecture

### Core Stack
- **Next.js 16** with App Router (app directory structure)
- **React 19** with React Compiler enabled (`reactCompiler: true` in next.config.ts)
- **TypeScript 5** with strict mode enabled
- **Tailwind CSS v4** via PostCSS plugin (`@tailwindcss/postcss`)
- **Path aliases**: `@/*` maps to project root for clean imports

### Directory Structure
```
tetris-league/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage (currently default Next.js template)
│   ├── layout.tsx         # Root layout with fonts (Geist Sans/Mono)
│   ├── globals.css        # Global Tailwind styles
│   └── api/               # API routes (empty currently)
├── components/
│   ├── layout/            # Header, Footer navigation components
│   ├── sections/          # Page sections (Hero)
│   └── ui/                # Reusable UI components (ScoreCard, StandingsTable)
├── lib/
│   └── types/             # TypeScript type definitions
└── public/                # Static assets
    └── images/
```

### Type System
All domain types are centralized in `lib/types/index.ts`:

**Core entities:**
- `Player` - Player profile with stats (rating, rank, games played, win rate, average score)
- `Team` - Team info with conference/division, colors, and stats
- `Match` - Game data with home/away teams, scores, status (scheduled/live/final)
- `Standing` - Leaderboard entry combining rank, team, and stats
- `NewsArticle` - Content with category (news/highlights/analysis/features)

**Key relationships:**
- Teams have `conference` ('East' | 'West') and track win/loss records
- Players belong to teams via `teamId` and have comprehensive stats
- Matches link teams and include venue information
- All stats include streaks and recent form (last 10 games)

### Component Patterns
Components follow these conventions:
- **Client components**: Marked with `'use client'` when using hooks (e.g., Header with useState)
- **Server components**: Default for static rendering (ScoreCard, StandingsTable, Hero)
- **Props interfaces**: Typed inline (e.g., `ScoreCardProps`, `StandingsTableProps`)
- **Styling**: Tailwind utility classes with gradient backgrounds and hover states
- **Team colors**: Applied via inline styles using `team.colors.primary/secondary`
- **Responsive design**: Mobile-first with sm/md/lg breakpoints

### Styling Approach
- Tailwind v4 with PostCSS plugin (no separate config file)
- Blue-purple gradient theme (`from-blue-900 via-purple-900 to-blue-800`)
- Team-specific colors via dynamic inline styles
- Dark mode support in layout (`dark:` variants)
- Geist font family (sans and mono) loaded via next/font

### Navigation Structure
Header defines these routes (not all implemented yet):
- `/scores` - Match scores
- `/schedule` - Game schedule
- `/standings` - Team rankings
- `/stats` - Statistics
- `/teams` - Team pages
- `/players` - Player profiles
- `/news` - News articles
- `/watch` - Live streaming
- `/tickets`, `/shop`, `/tv` - Additional sections

## Key Implementation Notes

### React Compiler
This project uses React 19's new compiler (`babel-plugin-react-compiler`). The compiler automatically optimizes re-renders, so avoid manual memoization (useMemo/useCallback) unless profiling shows benefit.

### TypeScript Configuration
- Strict mode enabled for type safety
- Path aliases: Use `@/lib/types` instead of `../../lib/types`
- Target ES2017 for broad browser support
- JSX transform: react-jsx (automatic runtime)

### Component Development
When creating new components:
1. Place in appropriate subdirectory (ui/, layout/, sections/)
2. Import types from `@/lib/types`
3. Use TypeScript for props interfaces
4. Apply Tailwind classes for styling
5. Mark as `'use client'` only if using hooks/interactivity
6. Use team colors via `team.colors.primary/secondary` for consistency

### Data Flow
Currently no data fetching is implemented. When adding:
- Use Server Components for initial data fetching
- Implement API routes in `app/api/` for dynamic data
- Consider Server Actions for mutations
- Keep types in `lib/types/` updated with API responses

### Linting & Code Quality
ESLint config extends:
- `eslint-config-next/core-web-vitals` - Next.js best practices
- `eslint-config-next/typescript` - TypeScript rules
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

Run linting before committing changes.

## Next Steps for Development
The current homepage is the default Next.js template. The project has:
- ✅ Component library started (ScoreCard, StandingsTable, Hero, Header, Footer)
- ✅ Type system defined
- ❌ Routes not implemented yet
- ❌ Data fetching not set up
- ❌ API endpoints not created

When building out features, follow the established patterns in existing components for consistency.
