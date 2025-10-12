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
