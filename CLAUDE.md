# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TimeBridge is a world clock and time zone converter web app for remote teams. Built with React 18 + TypeScript + Vite, deployed on Vercel. UI supports Korean and English. All state persists to localStorage (no backend).

## Build & Run Commands

```bash
npm install                # Install dependencies (use --legacy-peer-deps on Vercel)
npm run dev                # Dev server at http://localhost:5173
npm run build              # TypeScript check + production build to dist/
npm run preview            # Preview production build
npm run lint               # ESLint (flat config, strict: no unused locals/params)
```

No test framework is configured.

## Architecture

Client-side SPA with no external state management library. All state flows through React hooks in `App.tsx`.

- **App.tsx**: Root component. Owns all global state via `useLocalStorage` hooks: selected cities, time format (12/24h), theme (dark/light), language (en/ko), active tab. Two-tab UI: world clock display and city management.
- **Components** (`src/components/`): `Clock` renders a responsive grid of `CityCard`s. `CitySelector` handles city add/remove with search. `ThemeToggle` and `LanguageToggle` are header controls.
- **Hooks** (`src/hooks/`): `useCurrentTime` ticks every 1s to drive re-renders. `useLocalStorage<T>` provides type-safe persistent state.
- **Utils** (`src/utils/`): `cityData.ts` defines DEFAULT_CITIES (6) and ALL_CITIES (12) with timezone/i18n data. `timeUtils.ts` wraps the `Intl` API for timezone conversion and time-period classification (work/evening/night/morning/weekend). `translations.ts` holds all UI strings keyed by `en`/`ko`.
- **Types** (`src/types/index.ts`): Core interfaces — `City`, `TimeData`, `TimeFormat`, `Theme`.

## Key Patterns

- **Time zone handling**: All conversions use `Intl.DateTimeFormat` / `toLocaleString` with IANA timezone strings — no moment/luxon dependency.
- **i18n**: Custom translation map (`translations.ts`), not a library. Each city has both `name`/`nameKo` and `country`/`countryKo` fields.
- **City color scheme**: Each city gets a unique color in `CityCard.tsx` based on city ID. When adding a new city, a color mapping must be added there.
- **Dark mode**: Class-based (`dark` class on `<html>`), toggled via `useLocalStorage` and applied with a `useEffect` in `App.tsx`.
- **Path aliases**: `@/`, `@/components`, `@/hooks`, `@/utils`, `@/types` are configured in both `tsconfig.app.json` and `vite.config.ts`.

## Adding New Cities

1. Add city object to `ALL_CITIES` in `src/utils/cityData.ts` (include IANA timezone, Korean name, flag emoji)
2. Add color style mapping in `src/components/CityCard.tsx`

## Adding a New Language

1. Add translation strings in `src/utils/translations.ts`
2. Update the `Language` type in `src/types/index.ts`
3. Update `LanguageToggle.tsx` component
