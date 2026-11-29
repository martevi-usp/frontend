# Software test report — landing page

## Strategy

The landing work uses two automated test levels plus static/build checks:

| Level | Tool | Covered behavior |
|---|---|---|
| Unit | Vitest in Node | Initial controller state, immutable destination transition, and referential stability for a repeated selection. |
| Integration | Vitest + React server renderer + `MemoryRouter` + MUI `ThemeProvider` | Landing narrative and first museum caption render at `/`, carousel controls are present, all three destinations appear as links, and `/museus` renders exactly the 30-museum source list, metadata, and only the available galleries represented in that list. |
| Static | TypeScript (`npm run typecheck`) | Production source, test source, and configuration types. |
| Build | Vite (`npm run build`) | The complete application compiles and emits a production bundle. |
| Lint | Oxlint (`npm run lint`) | Source lint rules; current output contains only warnings that predate this landing change in other modules. |

## Test locations and traceability

| Requirement | Evidence |
|---|---|
| The initial preview is the atrium | `landingController.test.ts`: “starts with the atrium preview selected” |
| Selecting another destination updates the preview state without mutation | `landingController.test.ts`: “selects a destination without mutating the previous state” |
| Re-selecting the active item avoids a needless state object | `landingController.test.ts`: “keeps the same state object...” |
| The old placeholder is replaced by the complete narrative | `landingRoutes.test.tsx`: “renders the complete landing narrative...” |
| Links reach the atrium, puzzle, and museum directory | `landingRoutes.test.tsx`: “integrates the three requested destinations...” |
| The museums preview has a descriptive accessible label when selected | `landingRoutes.test.tsx`: “labels the museums preview when that destination is selected” |
| The museum directory lists exactly the 30 source museums | `landingRoutes.test.tsx`: “renders the museum directory with online visits and available galleries” |
| Museum cards include collection highlights and visitor addresses | `landingRoutes.test.tsx`: “renders the museum directory with online visits and available galleries” |
| The carousel uses the first museum from the atrium catalog and exposes its controls | `landingRoutes.test.tsx`: “renders the first museum from the atrium catalog and carousel controls” |

## Execution evidence

Execution date: 2026-11-28.

Command:

```text
npm test
```

Observed log:

```text
RUN  v4.1.11 frontend

Test Files  13 passed (13)
Tests       127 passed (127)
```

The totals include the complete frontend suite. The landing contribution is
two files and eleven tests: three unit tests and eight integration tests (the
home-link check runs once per route).

The directory test compares names, highlights and addresses in their
HTML-escaped form, as React's server renderer writes them (`Musée d&#x27;Orsay`
for “Musée d'Orsay”).

Local Chromium checks verified automatic rotation about every three seconds,
a six-second pause after the last manual selection, and automatic resumption
with focus and the pointer still on the activated arrow. The browser checks
also covered manual navigation with reduced motion, wraparound at the end of
the catalog, and the heading layout at 390 px and 320 px.

Additional successful commands:

```text
npm run typecheck
npm run build
npm run lint
```

No percentage coverage report was generated; the required execution evidence
is the test log above. The report therefore does not claim a line or branch
coverage percentage.

## Out of scope

- real network calls and backend warm-up behavior, because the landing page
  contains no new data-fetching logic;
- the puzzle's own behavior, already covered by its existing tests;
- browser-level hover animation, CSS breakpoint layout, and screenshot
  comparison;
- cross-browser and assistive-technology acceptance testing;
- performance and load testing.

Those exclusions are deliberate. The unit tests target the only new decision
logic, while the integration tests target the new route/component boundary.
The local Chromium check is separate from the committed Vitest suite.

