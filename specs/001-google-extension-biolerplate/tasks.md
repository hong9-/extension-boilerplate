```markdown
# Tasks: Google Extension Boilerplate

Feature: Google Extension Boilerplate (branch: `001-google-extension-biolerplate`)

Overview
- Primary goal: Provide a Vite + React + TypeScript boilerplate for a Chrome
  extension with popup and tabpanel UI, Biome formatting, tailwind styling,
  and build/dev scripts. Manifest V3 is the default.

Phases
- Phase 1 — Setup (shared infra)
- Phase 2 — Foundational (blocking prerequisites)
- Phase 3 — User Story P1: React popup + tabpanel scaffold (MVP)
- Phase 4 — User Story P3: Tools & verification (Biome, manifest, gitignore)
- Final Phase — Polish & integration

Numbered tasks (T001 ...)

T001 — [Setup] Create repository skeleton and install base dev dependencies
- Why: provide repeatable dev environment
- Files: `package.json`, `package-lock.json`, `tsconfig.json`
- Actions:
  - Add scripts: `dev`, `build`, `build:watch`, `format` (biome apply), `check` (biome check)
  - Add devDependencies (vite, typescript, biome, tailwindcss, vitest + testing libs optional)
  - [P] Install by running `npm ci` locally to verify.
  - Status: [X] Completed (verified `npm ci`)

T002 — [Setup] Add Vite config and base build outputs
- Files: `vite.config.js`, `postcss.config.cjs`, `tailwind.config.cjs`
- Actions:
  - Create `vite.config.js` configured to output extension bundles to `dist/`.
  - Configure `postcss` + `tailwind` integration.
  - [P] Verify `npm run dev` starts without errors.
  - Status: [X] Completed (`vite.config.js` present, build verified)

T003 — [Foundational] Add `manifest.json`, `.gitignore`, and `icons/`
- Files: `manifest.json`, `.gitignore`, `icons/README` and sample icons
- Actions:
  - Provide `manifest.json` with fields: `name`, `version`, `manifest_version: 3`, `action` (default popup), minimal `permissions`.
  - Ensure `.gitignore` includes `node_modules/` and `dist/`.
  - [P] Manual check: manifest file present and `.gitignore` contains required entries.
  - Status: [X] Completed (manifest, icons, `.gitignore` verified)

T004 — [Foundational] TypeScript config and source layout
- Files: `tsconfig.json`, `src/` directory
- Actions:
  - Add `tsconfig.json` with `jsx: react-jsx`, module resolution ESM, and `types: ['vitest/globals']` for tests.
  - Create source folders: `src/popup`, `src/tabpanel`, `src/background`, `src/contentScript`, `src/components`.
  - Status: [X] Completed (`tsconfig.json` present and source layout verified)

---

Phase 3 — User Story P1 (MVP): React popup + tabpanel scaffold

Goal
- Provide a working React-based popup and tabpanel with Tailwind styles that can be run via `npm run dev` and built to `dist/` for extension loading.

Acceptance criteria (independent tests)
- Dev: `npm run dev` starts and the popup UI is reachable in local module testing (JS runs and React renders).
- Build: `npm run build` produces `dist/` with popup/tabs assets and a `manifest.json` referencing them.

T005 — [US1] Create popup UI entry and React scaffold
- Files: `src/popup/main.tsx`, `src/popup/index.html`, `src/popup/components/PopupHeader.tsx`, `src/popup/styles.css`
- Actions:
  - Implement a minimal React app that renders a heading and a sample `Button` component.
  - [P] Components may be developed in parallel (different files).

T006 — [US1] Create tabpanel UI entry and scaffold
- Files: `src/tabpanel/main.tsx`, `src/tabpanel/index.html`, `src/tabpanel/components/TabHeader.tsx`, `src/tabpanel/styles.css`
- Actions:
  - Implement a minimal tabpanel React app with a sample input and a `TabHeader`.
  - Ensure styles via Tailwind are applied.

T007 — [US1] Provide simple UI components library (Button, TabHeader)
- Files: `src/components/ui/Button.tsx`, `src/tabpanel/components/TabHeader.tsx`
- Actions:
  - Implement minimal accessible components and export them for popup & tabpanel.
  - [P] Components implemented in separate files — parallelizable.

T008 — [US1] Wire manifest to built outputs and test build
- Files: `manifest.json` (or `dist/manifest.json`), `vite.config.js`
- Actions:
  - Update `manifest.json` to reference `dist/popup/index.html` and `dist/tabpanel/index.html` (or built scripts) in `action`/`web_accessible_resources` as needed.
  - Run `npm run build` and verify `dist/` contains expected files.

T009 — [US1] Add dev script and quickstart docs
- Files: `package.json` (scripts), `specs/001-google-extension-biolerplate/quickstart.md`
- Actions:
  - Add `dev` and `build` scripts to `package.json` and ensure quickstart docs describe loading `dist/` in Chrome.

Checkpoint: After T005–T009 the MVP popup + tabpanel should be runnable and buildable.

---

Phase 4 — User Story P3: Tools, Biome and verification

Goal
- Ensure repository formatting and basic CI checks pass; provide `format` & `check` scripts, Biome config, and ensure `manifest.json`/`.gitignore` meet FRs.

Acceptance criteria
- `npm run check` (biome check) returns no errors on CI; `npm run format` auto-applies formatting.

T010 — [US3] Add Biome config and scripts
- Files: `.biomerc` (or `biome.json`), `package.json` (scripts)
- Actions:
  - Add Biome config with sensible defaults (line width, quotes: single/double per project style) and enable `format` and `check` scripts in `package.json` (`biome format --apply`, `biome check`).
  - [P] Run `npm run check` locally and fix any immediate issues.
  - Status: [X] Completed (biome.json present; `npm run check` passed locally)

T011 — [US3] CI workflow for lint/format and tests
- Files: `.github/workflows/ci.yml`, `.github/workflows/biome.yml`
- Actions:
  - Add CI jobs: `biome check`, `build-and-test` (install, build, test), `component-tests` (fast unit tests).
  - Ensure Node version in workflow matches project requirements (Node >=20.19.0 if Vite plugin needs it).
  - Status: [X] Completed (CI workflows present; `biome.yml` updated for setup-node v5)

T012 — [US3] Ensure `.gitignore` and manifest presence
- Files: `.gitignore`, `manifest.json`
- Actions:
  - Confirm `.gitignore` contains `node_modules/` and `dist/`.
  - Confirm `manifest.json` required fields (name, version, manifest_version, action) exist.
  - Status: [X] Completed (verified manifest and .gitignore)

---

Final Phase — Polish & Cross-cutting

T013 — [Polish] Add README in Korean + English
- Files: `README.ko.md`, `README.en.md`
- Actions:
  - Add quickstart steps and contribute notes; mention Manifest V3 assumption.

T014 — [Polish] Add example icons and assets
- Files: `icons/*`, `src/assets/icons/*`
- Actions:
  - Include sample 128/48/16 icons and document their use in `manifest.json`.

T015 — [Polish] Add basic tests (optional)
- Files: `tests/Button.test.tsx`, `tests/Popup.test.tsx`, `tests/Tabpanel.test.tsx`, `vitest.config.ts`
- Actions:
  - Add minimal Vitest + @testing-library/react tests that assert rendering and basic interactions.
  - [P] Tests files can be authored in parallel.

Dependencies
- Story completion order: Foundational (T003,T004) -> US1 (T005..T009) -> US3 (T010..T012) -> Polish (T013..T015)

Parallel opportunities (examples)
- While T005 (popup scaffold) is in progress, T006 (tabpanel scaffold) and T007 (components) may be implemented in parallel since they touch different files.
- T010 (Biome config) and T009 (docs) can be parallel to component development.

MVP recommendation
- Implement User Story P1 only (T001–T009) for first deliverable. Add P3 tasks afterwards as a follow-up PR.

Estimated task count: 15

Generated: specs/001-google-extension-biolerplate/tasks.md

``` 