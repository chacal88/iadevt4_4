# Task 1.0: Infra: validate/install shadcn/ui + Tailwind baseline

<critical>Read the prd.md and techspec.md files in this folder, if you don't read these files your task will be invalidated</critical>

## Overview

Ensure the project has functional Tailwind + shadcn/ui to support the planned UI (slider, cards, grid) in React + Vite + TypeScript.

<requirements>
- Defined stack: React + Vite + TS with Tailwind and shadcn/ui components available.
- Respect code and React standards described in the project rules.
- Responsive layout (desktop 4 columns, mobile stacked) depends on these foundations.
- Don't create the components yourself, install components using ShadCN library commands (Use context7 MCP)
- Install dependencies using npm add, don't modify package.json yourself
</requirements>

## Subtasks

- [ ] 1.1 Verify Tailwind configuration (tailwind.config, postcss, index.css) and adjust if necessary.
- [ ] 1.2 Check if shadcn/ui is installed; add necessary components (Slider, Card, typography) according to existing DS.
- [ ] 1.3 Validate build/dev server after adjustments (Vite) ensuring styles load.
- [ ] 1.4 Document in README/notes brief dependencies and related commands.

## Implementation Details

Base on stack and design system decisions described in the techspec (React + Vite + Tailwind + shadcn/ui).

## Success Criteria

- Tailwind applied and functional on dev server and build.
- Required shadcn/ui components available for use without import errors.
- No build/start regressions; standard commands work.

## Relevant Files
- tailwind.config.* / postcss.config.*
- src/index.css (or equivalent)
- shadcn/ui setup (config, generated components)
- vite.config.* (if needed to adjust CSS paths/alias)

