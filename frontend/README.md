# Frontend (React + Vite + TypeScript)

Baseline ready for the PRD UI: React 19, Vite 7, Tailwind CSS, shadcn/ui components and TS strict mode.

## Stack & decisions
- TypeScript + Vite (`tsconfig.json` with `@/*` alias and strict enabled)
- Tailwind + `tailwindcss-animate` (colors/radius in `tailwind.config.js`, tokens in `src/index.css`)
- shadcn/ui CLI (`components.json` set to `tsx: true`, style `default`)
- Components installed via CLI: `button`, `card`, `slider`, `typography-demo`

## Commands
- `npm install` – install deps
- `npm run dev` – start Vite dev server
- `npm run build` – production build (type-strip by Vite)
- `npm run lint` – eslint (JS/TSX)
- `npx shadcn@latest add <component>` – add new shadcn/ui pieces (e.g., `slider`)

## Notes
- Global styles live in `src/index.css`; body already applies background/foreground colors and `font-sans`.
- shadcn typography item is not available in the registry; `typography-demo` was added via CLI to expose the typography tokens/styles used by the design system. Add further typography examples the same way if needed.
