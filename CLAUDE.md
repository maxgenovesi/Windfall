# CLAUDE.md — Windfall Frontend Rules

Windfall is a monorepo. This file governs **frontend work**, which lives in `client/`.

```
client/            # Next.js 14 (App Router) + React 18 + TypeScript — the website
server/            # Fastify + Prisma + Supabase API (see server/README.md)
python-services/   # Python ML/AI services (placeholder today)
```

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.
- **Invoke the `supabase` skill** for anything touching auth, sessions, or Supabase clients.

## Frontend Stack (the reality — match it, don't reinvent)
- **Next.js 14 App Router.** Pages and components live under `client/app/`. Server Components by default; add `"use client"` only when a component needs state/effects/handlers (e.g. `app/components/Nav.tsx`).
- **Styling is CSS Modules — NOT Tailwind.** Each component has a co-located `*.module.css` (e.g. `Nav.tsx` + `Nav.module.css`). There is no Tailwind, no CDN `<script>`, no utility classes. Do not add them.
- **Design tokens are the source of truth:** `client/app/globals.css` defines every color, spacing step, radius, shadow, and motion curve as CSS custom properties (`--accent`, `--bg-elevated`, `--space-*`, `--radius-*`, `--dur-*`, `--ease-*`). **Use the tokens; do not hardcode hex or px that a token already covers, and do not invent new brand colors.**
- **Fonts** are wired in `app/layout.tsx` via `next/font`: **Inter** (`--font-sans`, headings) and **JetBrains Mono** (`--font-mono`, body/UI/captions). Headings already get `-0.03em` tracking and Inter via `globals.css`; body is mono.
- **Import alias:** `@/*` → `client/` root (e.g. `import styles from "./Nav.module.css"`, `import { createClient } from "@/lib/supabase/client"`).
- **Images:** use `next/image`. Real brand asset lives at `client/assets/windfall_logo.png` — use it, not a placeholder.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft, deriving all values from the tokens in `globals.css` (see guardrails below).

## Brand Assets
- Real logo: `client/assets/windfall_logo.png`. Use it wherever a logo belongs.
- The palette is defined in `globals.css` (emerald accent `--accent: #26D962` on a near-black canvas). Use those exact tokens — do not invent brand colors.

## Running & Verifying Locally
- **Dev server:** `cd client && npm run dev` → serves at `http://localhost:3000` (Next default). If it's already running, don't start a second instance.
- **Typecheck after edits:** `cd client && npx tsc --noEmit` (must be clean).
- **Lint/format:** `npm run lint` and `npm run format` in `client/`.
- **Tests:** `npm run test:run` (Vitest).
- **Verification is currently manual:** there is **no automated screenshot tooling** in this repo (no `serve.mjs`, no `screenshot.mjs`, no Puppeteer). To verify a visual change, run the dev server and open `http://localhost:3000` yourself, or ask the user to. If headless screenshots are ever needed, Puppeteer would have to be added to `client/` first — call that out rather than assuming it exists.

## Anti-Generic Guardrails
- **Colors:** Use the `globals.css` tokens. Never hardcode a color a token already defines, and never introduce a color outside the emerald/neutral system.
- **Shadows:** Layered and color-tinted, low opacity — follow the existing pattern (emerald-tinted glows like `--accent-glow`, plus a soft black cast). No flat single-value shadows.
- **Typography:** Inter for display, JetBrains Mono for body/UI — already set up. Tight tracking on large headings, generous line-height on body. Mono, uppercase, letter-spaced captions/eyebrows are the house style (see `.searchKbd`, `.authEyebrow`).
- **Depth:** Respect the surface layering (`--bg-base` → `--bg-elevated` → `--bg-card`) and the fixed emerald `.atmosphere` glow. Surfaces should not all sit on one z-plane.
- **Animations:** Only animate `transform` and `opacity`, using the `--dur-*` / `--ease-*` tokens. Never `transition-all`. `prefers-reduced-motion` is already honored globally — keep it that way.
- **Interactive states:** Every clickable element needs hover, `:focus-visible`, and active states. `:focus-visible` has a global emerald outline in `globals.css`; add hover/active per component.
- **Spacing:** Use the `--space-*` scale, not arbitrary px.

## Hard Rules
- Do not add Tailwind or any utility-CSS framework.
- Do not hardcode colors/spacing that a token in `globals.css` already defines.
- Do not add sections, features, or content not asked for; do not "improve" a provided reference — match it.
- Do not use `transition-all`.
- Do not claim a visual/screenshot pass you didn't actually perform (there's no tooling for it — say so).
