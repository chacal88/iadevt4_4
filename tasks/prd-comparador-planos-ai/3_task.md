# Task 3.0: Domain & context: Plan type and PlansProvider with fetch/budget

<critical>Read the prd.md and techspec.md files in this folder, if you don't read these files your task will be invalidated</critical>

## Overview

Define the `Plan` domain model in TypeScript and implement the `PlansProvider` context that manages global state for plans and budget, fetching from `/plans` and exposing loading/error/refetch.

<requirements>
- `Plan` type with fields defined in the techspec.
- Context with state `plans`, `budget`, `isLoading`, `error?`, `setBudget(value: number[])`, `refetch()`.
- Fetch from `/plans` with error handling and logging.
- Default budget 0–200; integration with Slider (shadcn array value).
</requirements>

## Subtasks

- [x] 3.1 Create `src/types/plan.ts` with the `Plan` interface according to specification.
- [x] 3.2 Implement `PlansProvider` (Context API) with initial fetch from `/plans`, states and `setBudget`.
- [x] 3.3 Expose `usePlans` hook (or similar) for safe consumption in components.
- [x] 3.4 Implement `refetch` and error handling (message + console.error).
- [x] 3.5 Ensure strict types and default values (initial budget, empty lists).

## Implementation Details

Base on interfaces and flow described in the techspec (PlansProvider fetches `/plans`, distributes via context, budget controlled by shadcn Slider).

## Success Criteria

- `Plan` types available and reused in components.
- Context provides reactive data and budget state; successful fetch populates `plans`.
- Errors exposed in state and logged; `refetch` functional.

## Relevant Files
- src/types/plan.ts
- src/context/plans-context.tsx (and auxiliary hook, if any)

