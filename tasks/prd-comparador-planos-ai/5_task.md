# Task 5.0: Tests: unit and integration PlansPage

<critical>Read the prd.md and techspec.md files in this folder, if you don't read these files your task will be invalidated</critical>

## Overview

Cover with unit and integration tests the main components (slider, grid/column) and the complete `PlansPage` flow, including data loading, filtering by budget and error handling.

<requirements>
- Use vitest + @testing-library/react according to project standards.
- Unit: BudgetSlider (range 0–200, USD formatting, change event), PlanGrid/PlanColumn (`priceUsd <= budget` filter, placeholder).
- Integration: PlansPage with mock fetch from `/plans`, loading/success/error states, retry and cumulative filtering.
</requirements>

## Subtasks

- [ ] 5.1 Test `BudgetSlider`: render range, displayed value, callback called on change.
- [ ] 5.2 Test `PlanGrid`/`PlanColumn`: filtering by budget, four columns, placeholders.
- [ ] 5.3 Test `PlansPage`: mock fetch success (render data, Free+Pro filtering), mock error (message + retry button that refetches).
- [ ] 5.4 Add basic responsiveness checks via utility classes/snapshots where applicable.

## Implementation Details

Follow testing approach described in the techspec: AAA, test independence, fetch `/plans` mocks, and main states coverage.

## Success Criteria

- Test suite passes in vitest; cases cover success/error/refetch and budget filtering.
- Critical behavior (slider range, filtering, placeholders, retry) guaranteed via asserts.

## Relevant Files
- src/components/__tests__/* (or equivalent folder)
- src/pages/__tests__/plans-page.test.tsx (or similar)
- fetch mocks/utilities (vitest setup)

