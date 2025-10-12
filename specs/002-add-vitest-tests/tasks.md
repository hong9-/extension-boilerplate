# Tasks: Add Vitest tests and CI integration

Feature: Add Vitest tests, coverage reporting, and CI integration for the extension-boilerplate project
Feature dir: `/home/hong9/extension-boilerplate/specs/002-add-vitest-tests`

Summary
-------
This tasks list implements unit and environment tests for the repository using Vitest, wires up coverage with the v8 provider, and ensures CI runs builds, checks and uploads coverage artifacts. Tasks are organized by user story (priority order). Each task includes exact file paths, commands to run locally, and clear acceptance criteria so an LLM or developer can execute them without additional context.

Conventions / Contract
- Inputs: repository root at `/home/hong9/extension-boilerplate`.
- Outputs: tests under `tests/`, vitest config at `vitest.config.ts`, CI at `.github/workflows/ci.yml`, coverage artifact in `coverage/`.
- Success: All Vitest tests pass locally and in CI; Biome check passes; build produces `dist/`.

Edge assumptions made
- The feature is titled "Add Vitest tests and CI integration" (inferred from folder/branch name).
- The repo uses Node + npm, Vite as the build tool, Biome for formatting/linting, and Vitest for testing (these are present in the repo).
- Tests should be small unit tests for UI components and simple smoke tests for background/content scripts.

Phase 1 — Setup (project initialization)
---------------------------------------

T001 — Create/verify vitest config (file: `/home/hong9/extension-boilerplate/vitest.config.ts`) [P]
- Action: Create `vitest.config.ts` that exports a config suitable for React + TypeScript + jsdom, enabling coverage with @vitest/coverage-v8.
- File contents (minimal):
  - import { defineConfig } from 'vitest/config'
  - export default defineConfig({ test: { environment: 'jsdom', coverage: { provider: 'v8', reporter: ['text', 'lcov'], enabled: true } } })
- Local command: none; file creation only.
- Acceptance: `npx vitest -v` should print Vitest version; `npx vitest --coverage --reporter=verbose --run` picks up the config.

T002 — Add test utilities (file: `/home/hong9/extension-boilerplate/tests/setupTests.ts`) [P]
- Action: Create a test setup file that adds DOM matchers and configures the testing environment (jest-dom + user-event setup). Export nothing.
- Content: import '@testing-library/jest-dom'; (and any global mocks like chrome.* if needed)
- Local command: Run `npx vitest --globals` after to ensure setup loaded via `setupFiles` in `vitest.config.ts`.
- Acceptance: Tests that import `@testing-library/jest-dom` assertion (e.g., toBeInTheDocument) work.

T003 — Ensure package.json scripts & devDeps (file: `/home/hong9/extension-boilerplate/package.json`) [P]
- Action: Verify/add the following scripts and devDependencies:
  - scripts.test -> "vitest"
  - scripts.test:coverage -> "vitest --coverage"
  - devDependencies include: "vitest", "@vitest/coverage-v8", "@testing-library/react", "@testing-library/jest-dom", "jsdom"
- Commands to run locally:
  - npm install --save-dev vitest @vitest/coverage-v8 @testing-library/react @testing-library/jest-dom jsdom
  - npm run test -- --watch (sanity check)
- Acceptance: `npm run test -- --coverage` runs without prompting to install missing coverage provider and reports coverage.

T004 — Create `tests/` directory and add placeholder test files [P]
- Action: Create the directory `/home/hong9/extension-boilerplate/tests` if missing and add placeholder tests:
  - `tests/Button.test.tsx`
  - `tests/Popup.test.tsx`
  - `tests/Tabpanel.test.tsx`
  - `tests/background.test.ts`
  - `tests/contentScript.test.ts`
- Content guideline: Each test should import the component/module, render the minimal DOM, and assert a visible string or exported function result.
- Acceptance: Running `npm run test` discovers those tests.

Phase 2 — Foundational tasks (blocking prerequisites for all user stories)
------------------------------------------------------------------------

T005 — Configure CI Node version and caching (file: `.github/workflows/ci.yml`) [sequential]
- Action: Ensure workflow uses Node >= 20.19.0 and caches `~/.npm` or `~/.cache` for speed. Add `permissions: contents: read` to minimize scope.
- Commands:
  - Edit `.github/workflows/ci.yml` to set `node-version: '20.19.0'` and caching step `actions/cache@v4` with key: `Linux-node-${{ hashFiles('**/package-lock.json') }}`.
- Acceptance: CI runner reports node v20.19.0 and cache restore or miss; build no longer fails due to node engine mismatch.

T006 — Ensure coverage provider dependency is in lockfile (files: `package.json`, `package-lock.json`) [sequential]
- Action: Add `@vitest/coverage-v8` to devDependencies and run `npm install` to update lockfile. Commit both package.json and package-lock.json.
- Local commands:
  - npm install --save-dev @vitest/coverage-v8
  - git add package.json package-lock.json && git commit -m "chore: add vitest coverage provider"
- Acceptance: `npm ci` runs without missing dependency errors.

T007 — Ignore coverage outputs (file: `.gitignore`) [sequential]
- Action: Add `coverage/` to `.gitignore` to prevent accidental check-in of coverage artifacts.
- Acceptance: `git status` shows no tracked coverage files; `git add coverage/` is ignored.

Phase 3 — User Story 1 (US1) — Unit tests for UI components (Priority P1)
------------------------------------------------------------------

Story goal
: Add unit tests for the primary UI components so each renders and exposes expected text/behavior.

Independent test criteria
- Running `npm run test -- tests/Button.test.tsx` should pass.
- Component test files should be runnable independently and exercise rendering + basic interactions.

US1 Tasks (T008 - T014)

T008 [US1] Implement `tests/Button.test.tsx` (file: `/home/hong9/extension-boilerplate/tests/Button.test.tsx`) [P]
- Action: Create a test that imports `src/components/ui/Button.tsx`, renders it with a label "Click me", and asserts the label is in the document.
- Command: npx vitest tests/Button.test.tsx --run
- Acceptance: Test passes locally.

T009 [US1] Implement `tests/Popup.test.tsx` (file: `/home/hong9/extension-boilerplate/tests/Popup.test.tsx`) [P]
- Action: Import `src/popup/components/PopupHeader.tsx` or `src/components/Popup.tsx`, render, assert header text.
- Command: npx vitest tests/Popup.test.tsx --run
- Acceptance: Test passes.

T010 [US1] Implement `tests/Tabpanel.test.tsx` (file: `/home/hong9/extension-boilerplate/tests/Tabpanel.test.tsx`) [P]
- Action: Create a test that imports `src/tabpanel/components/TabHeader.tsx` or `src/components/Tabpanel.tsx`, renders and asserts tab labels.
- Command: npx vitest tests/Tabpanel.test.tsx --run
- Acceptance: Test passes.

T011 [US1] Add component mock/stub if component depends on extension APIs (file: `/home/hong9/extension-boilerplate/tests/__mocks__/chrome.ts`) [P]
- Action: Provide a lightweight mock for global `chrome` APIs used by components.
- Acceptance: Components relying on `chrome.*` no longer throw during tests.

T012 [US1] Run grouped component tests locally and commit changes (files: tests/*) [sequential]
- Action: Run `npm run test -- tests/Button.test.tsx tests/Popup.test.tsx tests/Tabpanel.test.tsx --coverage` and verify green.
- Commit files: git add tests/*.test.* && git commit -m "test: add unit tests for UI components"
- Acceptance: Vitest returns 0 exit code locally and generates coverage.

T013 [US1] Ensure Biome formatting compatibility for new test files (command)
- Action: Run `npm run format` or `npx biome format --apply` to format test files, then `npm run check`.
- Acceptance: No Biome errors.

T014 [US1] Add test-only CI step (optional) to run component tests faster [P]
- Action: Add an additional lightweight workflow job that runs only component tests to speed feedback. This job runs in parallel to full build-and-test. Modify `.github/workflows/ci.yml` to add job `component-tests`.
- Acceptance: GitHub Actions shows a component-tests job and it completes successfully.

Phase 4 — User Story 2 (US2) — Tests for background and content scripts (Priority P2)
-----------------------------------------------------------------------

Story goal
: Add smoke/unit tests for background and contentScript to ensure message passing or exported functions work.

Independent test criteria
- `npm run test -- tests/background.test.ts` passes.

US2 Tasks (T015 - T018)

T015 [US2] Implement `tests/background.test.ts` (file: `/home/hong9/extension-boilerplate/tests/background.test.ts`) [P]
- Action: Import `/src/background/index.ts`, test exported handler functions or simulate simple behavior (e.g., event listener registration returns expected value).
- Acceptance: Test passes locally.

T016 [US2] Implement `tests/contentScript.test.ts` (file: `/home/hong9/extension-boilerplate/tests/contentScript.test.ts`) [P]
- Action: Import `/src/contentScript/index.ts` and test main exported function or behavior with a mocked DOM.
- Acceptance: Test passes locally.

T017 [US2] Add minimal DOM mock or JSDOM setup if tests need it (extend `tests/setupTests.ts`) [sequential]
- Action: Add required globals or mocks used by content script tests.
- Acceptance: Tests run without runtime errors.

T018 [US2] Commit background/contentScript tests and update test runner include patterns (package.json) [sequential]
- Action: git add/commit tests and ensure `vitest` is configured to pick `.ts` tests in `tests/` directory.
- Acceptance: `npm run test` runs all tests including these.

Phase 5 — User Story 3 (US3) — CI coverage + artifact upload (Priority P3)
----------------------------------------------------------------

Story goal
: Ensure CI runs checks, builds, tests and uploads coverage artifacts; fail fast on format/lint errors.

Independent test criteria
- GitHub Actions `ci.yml` run completes and uploads a coverage artifact.

US3 Tasks (T019 - T023)

T019 [US3] Ensure CI runs `biome check` before build (file: `.github/workflows/ci.yml`) [sequential]
- Action: Add a `Run Biome format check` step that executes `npm run check` (which runs `biome check`) and fails on non-zero exit.
- Acceptance: CI job fails if Biome reports errors.

T020 [US3] Ensure CI runs `npm run build` and then `npm run test -- --coverage` (file: `.github/workflows/ci.yml`) [sequential]
- Action: Ensure `build` and `test` steps exist (already present). If missing, add them in order build -> test.
- Acceptance: Build and test steps execute and finish successfully in CI.

T021 [US3] Upload coverage artifact (file: `.github/workflows/ci.yml`) [sequential]
- Action: Ensure `actions/upload-artifact@v4` uploads coverage folder as `coverage-report` and sets `if-no-files-found: warn`.
- Acceptance: Artifact present in Actions UI and downloadable.

T022 [US3] Add coverage threshold enforcement (optional) [sequential]
- Action: Add a post-test step that checks coverage summary and fails if lines/branches below configured threshold (e.g., 50% lines). Implement via a small Node script or use `c8`/`istanbul` tooling.
- Acceptance: CI fails when coverage drops below threshold.

T023 [US3] Commit CI changes and trigger workflow (sequential)
- Action: git add/commit `.github/workflows/ci.yml` changes and push; validate run in Actions.
- Acceptance: CI run passes and artifact uploaded.

Phase 6 — Polish & Cross-cutting Concerns
---------------------------------------

T024 — Documentation: update `specs/002-add-vitest-tests/quickstart.md` with exact commands to run tests & coverage [sequential]
- Action: Update quickstart to include `npm ci`, `npm run test -- --coverage` and how to download coverage artifact from Actions.
- Acceptance: README/quickstart includes commands and example outputs.

T025 — Add coverage badge to README (file: `README.md`) [sequential]
- Action: Add a placeholder coverage badge and link to the latest artifact or to a coverage reporting service once available.
- Acceptance: README references coverage and points to Actions artifact URL.

T026 — Optional: Add test matrix for Node versions (CI) [P]
- Action: Expand the CI to test Node 20.19 and latest LTS in a matrix. This runs in parallel and increases confidence.
- Acceptance: CI matrix shows multiple runs.

Dependencies & Execution Order
------------------------------
- Phase 1 (Setup) must complete before Phase 2 (Foundational) can be validated (T001-T004 -> T005-T007).
- Foundational must complete before any user story (T005-T007 -> T008+).
- US1 and US2 tasks are parallelizable between each other (component tests vs background tests) after foundational tasks complete.
- US3 (CI changes) is safest after at least one green local test run (after T012 or T018) but some CI edits may be committed earlier if isolated.

Parallel execution examples
---------------------------
- After T007 (foundational):
  - Worker A: implement T008, T009, T010 (component tests) in parallel (different files) [P]
  - Worker B: implement T015, T016 (background/content tests) in parallel (different files) [P]
  - Worker C: implement T006 and T005 (lockfile + CI Node) — note T006 updates lockfile and is sequential relative to package.json edits.

Task counts & summary
---------------------
- Total tasks: 26 (T001..T026)
- Per story:
  - Setup/Foundation: 7 tasks (T001-T007)
  - US1 (P1 components): 7 tasks (T008-T014)
  - US2 (P2 background/content): 4 tasks (T015-T018)
  - US3 (P3 CI/coverage): 5 tasks (T019-T023)
  - Polish: 2 tasks (T024-T026)

Independent test criteria (per story)
- US1: Running component tests individually passes and provides coverage for component files.
- US2: Background and content script tests pass in Node/jsdom and do not rely on a real extension runtime.
- US3: CI runs build+tests and uploads coverage artifact; failure occurs on non-zero test/format errors.

Suggested MVP
-------------
- Implement only Phase 1 + T008-T012 (create config, test files for Button/Popup/Tabpanel, run them locally) — this delivers quick value (test coverage for UI components) and can be expanded.

Files created/edited by these tasks (explicit)
- `/vitest.config.ts` — test runner configuration
- `/tests/setupTests.ts` — test setup file
- `/tests/Button.test.tsx`, `/tests/Popup.test.tsx`, `/tests/Tabpanel.test.tsx`
- `/tests/background.test.ts`, `/tests/contentScript.test.ts`
- `/package.json` (scripts/devDeps)
- `/package-lock.json` (updated by `npm install`)
- `/.github/workflows/ci.yml` (CI edits)
- `/.gitignore` (coverage/ entry)
- `/specs/002-add-vitest-tests/tasks.md` (this file)

Execution hints for LLM or developer
-----------------------------------
- Run commands locally in the repository root. Example:

```bash
npm ci
npm run test -- --coverage
npx biome check
```

- Use `npx vitest <file>` to run a single test file during development.
- Commit small batches (e.g., add one test file + run it) to reduce CI churn.

Generated path
--------------
- tasks.md path: `/home/hong9/extension-boilerplate/specs/002-add-vitest-tests/tasks.md`

Summary (automated):
- Total tasks: 26
- Tasks per story: Setup/Foundation 7, US1 7, US2 4, US3 5, Polish 3
- Parallel opportunities: Many tests are independent by file and can be implemented concurrently (marked [P]).
# tasks.md — Add vitest tests for src files

Feature directory: `/home/hong9/extension-boilerplate/specs/002-add-vitest-tests`

Overview
- Feature goal: 저장소의 `src/` 주요 파일들에 대해 `vitest` 기반 단위테스트를 추가하고, CI에 테스트 및 Biome 검사를 통합하여 PR 빌드 파이프라인을 확보한다.

Phases & Task numbering (T###)

Phase 1 — Setup (공통 인프라)

- T001 — 초기 리포지토 준비: package.json에 테스트 스크립트와 devDependencies 추가
  - 파일: `/package.json`
  - 작업: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` 등 devDependencies 추가 및 `test`/`test:watch` 스크립트 추가
  - 산출물: 변경된 `package.json` (PR 준비)
  - 병렬 가능: [P]

- T002 — Vitest 설정 파일 추가
  - 파일: `/vitest.config.ts`
  - 작업: jsdom 환경, `setupFiles` 지정(`tests/setupTests.ts`) 등 기본 설정 작성
  - 산출물: `vitest.config.ts`
  - 병렬 가능: [P]

- T003 — 테스트 공통 초기화 파일 추가
  - 파일: `/tests/setupTests.ts`
  - 작업: `@testing-library/jest-dom` import 등 테스트 전역 setup 작성
  - 산출물: `tests/setupTests.ts`
  - 병렬 가능: [P]

Checkpoint: Phase 1 완료 전에는 어떤 사용자 스토리도 시작하지 마십시오.

Phase 2 — Foundational (blocking prerequisites)

- T004 — CI 파이프라인에 테스트와 Biome 검증 단계 추가
  - 파일: `/.github/workflows/ci.yml`
  - 작업: `npm ci` -> `npm run check` 및 `npm run format -- --check` -> `npm run build` -> `npm run test -- --coverage` 순서로 실행되도록 워크플로우 업데이트
  - 산출물: CI 워크플로우 파일 업데이트
  - 병렬 가능: (아님)

- T005 — 로컬 빌드/테스트 명령 문서화 (quickstart 업데이트)
  - 파일: `specs/002-add-vitest-tests/quickstart.md` (또는 루트 README에 섹션 추가)
  - 작업: `npm install` / `npm run build` / `npm run test` 절차 서술
  - 산출물: quickstart 문서
  - 병렬 가능: [P]

Checkpoint: Phase 2 완료 후 CI가 테스트 실패 시 PR을 차단하도록 동작하는지 확인

Phase 3 — User Story Implementation (Priority order)

US1 - P1: 개발자가 핵심 UI 컴포넌트(Button, Popup, Tabpanel)를 단위 테스트로 검증할 수 있어야 한다

Story goal: `src/components/ui/Button.tsx`, `src/components/Popup.tsx`, `src/components/Tabpanel.tsx`의 동작을 보장하는 단위 테스트 추가

Independent test criteria:
- 각 컴포넌트는 최소 하나의 렌더 테스트를 통과해야 함 (children 렌더, 기본 액션 존재 등)

Tasks for US1:
- T006 — Button 유닛 테스트 작성
  - 파일: `tests/Button.test.tsx`
  - 작업: Button이 children을 렌더하는지, variant 속성에 따라 className이 변경되는지 테스트
  - 산출물: `tests/Button.test.tsx`
  - 병렬 가능: [P] (다른 컴포넌트 테스트와 병렬)

- T007 — Popup 유닛 테스트 작성
  - 파일: `tests/Popup.test.tsx`
  - 작업: Popup이 헤더/본문/버튼을 렌더하는지 확인(예: 'sample popup' 텍스트 포함)
  - 산출물: `tests/Popup.test.tsx`
  - 병렬 가능: [P]

- T008 — Tabpanel 유닛 테스트 작성
  - 파일: `tests/Tabpanel.test.tsx`
  - 작업: Tabpanel이 필드 및 버튼(ghost variant)을 렌더하는지 테스트
  - 산출물: `tests/Tabpanel.test.tsx`
  - 병렬 가능: [P]

Checkpoint: 모든 US1 테스트가 로컬에서 통과하고 CI에서 통과하는지 확인

US2 - P2: background 와 contentScript의 기본 동작에 대한 smoke 테스트를 제공한다

Story goal: background/service worker와 content script의 존재와 기본 DOM 상호작용을 검증하는 가벼운 테스트 추가

Tasks for US2:
- T009 — background 파일 존재/기본 핸들러 smoke test 작성
  - 파일: `tests/background.test.ts`
  - 작업: 빌드 출력/파일 존재를 편의상 검증하거나 기본 스텁이 동작하는지 확인
  - 산출물: `tests/background.test.ts`
  - 병렬 가능: [P]

- T010 — contentScript DOM 조작 smoke test 작성
  - 파일: `tests/contentScript.test.ts`
  - 작업: content script가 삽입하는 DOM 요소 시뮬레이션 검증(예: badge id 존재)
  - 산출물: `tests/contentScript.test.ts`
  - 병렬 가능: [P]

Checkpoint: US2 테스트는 통과되며, contentScript 관련 테스트는 jsdom에서 안정적으로 동작하는지 확인

US3 - P3: CI에서 커버리지 보고 및 배지(선택)

Story goal: 테스트 커버리지 리포트 생성(예: `--coverage`) 및 README에 배지 추가(선택)

Tasks for US3:
- T011 — CI에서 커버리지 수집 및 업로드 구성
  - 파일: `.github/workflows/ci.yml` (수정)
  - 작업: `npm run test -- --coverage` 실행 후 (옵션) coverage artifact 업로드 또는 Codecov 등 외부 서비스 업로드 스텝 추가
  - 산출물: CI 로그에 coverage 리포트 또는 업로드된 artifact
  - 병렬 가능: (아님)

- T012 — README에 커버리지/테스트 상태 배지 추가(선택)
  - 파일: `README.md`
  - 작업: Codecov/Actions 배지 마크다운 추가
  - 병렬 가능: [P]

Final Phase — Polish & Cross-cutting

- T013 — 테스트 누락/취약점 확인 및 보완
  - 파일: `tests/` 폴더 전반
  - 작업: 취약점(취약한 dev deps) 보고, `npm audit` 결과 검토 및 필요 시 패치
  - 산출물: 보완된 테스트 및 감사/리포트
  - 병렬 가능: [P]

- T014 — 문서화 및 PR 템플릿 업데이트
  - 파일: `specs/002-add-vitest-tests/quickstart.md`, `.github/PULL_REQUEST_TEMPLATE.md`(선택)
  - 작업: 테스트 실행/작성 가이드 추가
  - 병렬 가능: [P]

Number of tasks: 14 (T001..T014)

Task distribution by story
- Setup/Foundation: T001..T005 (5 tasks)
- US1 (P1): T006..T008 (3 tasks)
- US2 (P2): T009..T010 (2 tasks)
- US3 (P3): T011..T012 (2 tasks)
- Final/Polish: T013..T014 (2 tasks)

Parallel opportunities
- Most unit test file creations (T006..T010) are parallelizable when they touch different files
- Setup tasks that modify different files (package.json, vitest.config.ts, tests/setupTests.ts) are parallelizable

Dependency graph (high level)
- Phase 1 (T001..T003) -> Phase 2 (T004..T005) -> US1 (T006..T008) & US2 (T009..T010) (can run in parallel after foundational) -> US3 (T011..T012) -> Final (T013..T014)

Parallel execution example (per story)
- Example: While T001 (package.json edits) runs, T002 (vitest.config.ts) and T003 (tests/setupTests.ts) can run in parallel. After T004 updates CI, developers can implement T006..T010 tests in parallel.

MVP suggestion
- Minimum viable scope: implement Phase1 + US1 only (T001..T003, T004, T006..T008). 이 조합만으로도 개발자가 핵심 컴포넌트에 대해 단위 테스트를 실행하고 PR에서 테스트 통과 여부를 검증할 수 있습니다.

How to proceed (next steps)
1. 실행: 각 T###를 담당할 개발자/PR 단위를 정하고 PR을 생성합니다.
2. 우선순위: T001..T005를 먼저 적용하여 CI와 로컬 환경을 준비합니다.
3. 구현: T006..T008을 병렬로 구현하여 빠르게 테스트 커버리지를 확보합니다.

Generated by: `.specify/scripts` task generator
