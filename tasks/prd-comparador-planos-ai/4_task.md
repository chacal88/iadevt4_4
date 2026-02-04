# Task 4.0: UI slider + grid + page (filter, responsive, states)

<critical>Read the prd.md and techspec.md files in this folder, if you don't read these files your task will be invalidated</critical>

## Overview

Build the comparator interface: budget slider 0–200 USD, plan components (cards/columns/grid with four fixed columns and placeholders), and page that composes everything with loading/error/empty states and desktop/mobile responsiveness.

<requirements>
- shadcn Slider 0–200, displays value formatted in USD, updates budget in context.
- Grid maintains 4 columns (Copilot, Cursor, Claude Code, Windsurf); mobile stacked.
- Filtering `priceUsd <= budget` displaying eligible plans cumulatively; placeholder when empty.
- Page handles loading/error/empty; retry button on error.
</requirements>

## Subtasks

- [ ] 4.1 Implement `BudgetSlider` with shadcn slider, USD display, aria-label and integration with `setBudget`.
- [ ] 4.2 Create `PlanCard` showing name, price, billing, features and limits.
- [ ] 4.3 Implement `PlanColumn` with placeholder when no plans.
- [ ] 4.4 Implement `PlanGrid` that receives plans filtered by budget and renders four fixed columns, responsive (desktop grid, mobile stack).
- [ ] 4.5 Implement `PlansPage` composing slider + grid, handling loading/error/empty states and retry via `refetch`.

## Implementation Details

Follow techspec flow: context data, client-side filtering (`priceUsd <= budget`), layout with Tailwind + shadcn (Slider, Card), responsiveness and placeholders.

## Success Criteria

- Moving the slider immediately updates the budget and filtered grid.
- Grid always shows four columns; on mobile, columns stacked.
- Loading, error (with retry) and empty states displayed appropriately.

## Relevant Files
- src/components/budget-slider.tsx
- src/components/plan-card.tsx
- src/components/plan-column.tsx
- src/components/plan-grid.tsx
- src/pages/plans-page.tsx

