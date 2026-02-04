# Task 2.0: Data & API: plans.json, populate real data, /plans handler

<critical>Read the prd.md and techspec.md files in this folder, if you don't read these files your task will be invalidated</critical>

## Overview

Create the single data source `plans.json` with real information (prices, features, limits) and expose the `GET /plans` endpoint that reads this file in the Vite dev server/Express-lite, to supply the frontend.

<requirements>
- `Plan[]` structure according to techspec (id, tool, name, priceUsd, billingPeriod, features, limits?).
- Data researched from official sources; include update field (`generatedAt` or similar).
- `GET /plans` endpoint reading the JSON; returns 500 on read error.
- Data not hardcoded in components; loaded via fetch to the endpoint.
</requirements>

## Subtasks

- [ ] 2.1 Define and create `public/data/plans.json` with `Plan[]` schema and metadata (e.g.: generatedAt).
- [ ] 2.2 Research prices/features/limits on official pages (Copilot, Cursor, Claude Code, Windsurf) and populate the JSON.
- [ ] 2.3 Implement `/plans` handler that reads the JSON and responds with `Plan[]` (Vite middleware or server/Express-lite).
- [ ] 2.4 Handle IO/parse errors returning 500; log for debug.
- [ ] 2.5 Ensure the endpoint works in dev and in the expected production build/server.

## Implementation Details

Follow the techspec: `/plans` route reading static file, no hardcode in frontend; data structure aligned with `Plan` type.

## Success Criteria

- `GET /plans` responds `200` with valid `Plan[]`; on failure, responds `500`.
- `plans.json` contains real data with prices/resources/limits and update metadata.
- Dev server and build serve the endpoint without additional consumer configurations.

## Relevant Files
- public/data/plans.json
- server/plans-handler.ts (or equivalent Vite middleware)
- vite.config.* / production server that serves the build + endpoint

