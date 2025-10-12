```markdown
# 기능 사양: Google Extension Boilerplate

**Feature Branch**: `001-google-extension-biolerplate`
**Created**: 2025-10-12
**Status**: Draft
**Input**: 사용자 설명(요약): "Google extension boilerplate 프로젝트 환경 생성. React 기반 팝업/탭패널 사용. 번들링 및 빌드, TypeScript(Esm), 포맷 관리(Biome), manifest.json 기본값, .gitignore(node_modules, dist 포함), vite 설정 제공." 

## 사용자 시나리오 및 테스트 *(필수)*

### User Story 1 - 개발자용 React 기반 팝업/탭패널 스캐폴드 (Priority: P1)

설명: 개발자는 저장소에서 제공하는 샘플 스캐폴드로 확장 팝업(popup)과 탭패널(tabpanel) UI를 빠르게 실행하고 확인할 수 있어야 합니다. 기본 제공 스캐폴드는 React 기반의 UI를 포함하며, 개발자가 로컬에서 빠르게 확인하고 커스터마이즈할 수 있어야 합니다.

왜 우선순위인가: 사용자(개발자)가 확장 UI를 빠르게 검증하고 커스터마이즈할 수 있어야 하므로, UI 스캐폴드는 초기 가시성과 피드백 루프를 제공하는 핵심 가치입니다.

독립 테스트 방법: 개발 환경에서 종속성 설치 후 제공된 dev 스크립트를 실행 → 브라우저에서 확장 팝업을 로드하여 UI가 렌더링 되는지 확인.

수용 시나리오:
1. Given: 클린 체크아웃된 `feat/react` 브랜치, When: 종속성 설치 및 dev 서버 실행, Then: 브라우저에서 팝업 UI가 정상 렌더링되고 Tailwind 스타일이 적용된다.
2. Given: production 빌드 실행, When: 번들 결과를 확장으로 로드, Then: 팝업과 탭패널이 정상 동작한다.

---

### User Story 2 - React 비포함(순수) 버전 스캐폴드 (Priority: P2)

(참고) 이 사양은 React 기반 사용 사례만 대상으로 합니다. 순수(React 미포함) 버전은 더 이상 요구사항에 포함되지 않습니다.

---

### User Story 3 - 도구화·검증 (Priority: P3)

설명: 개발자가 일관된 코드 스타일과 포맷을 유지하도록 Biome을 설정하고, manifest.json 기본값과 `.gitignore`가 포함된 초기 리포지토 상태를 제공합니다. Vite 설정 파일을 통해 manifest에 선언된 모든 JS/TS 파일이 번들링되도록 구성합니다.

독립 테스트 방법: `biome check` 및 `biome format --check` 실행(또는 CI에서 동작 확인). manifest.json 존재 여부 및 필수 필드 확인. `.gitignore`에 `node_modules/`와 `dist/`가 포함되어 있는지 확인.

수용 시나리오:
1. Given: 프로젝트 루트, When: `biome check` 실행, Then: 포맷/린트 오류가 없음(또는 CI에서 포맷 실패로 PR 차단).
2. Given: repo 루트, When: 파일 목록 확인, Then: `manifest.json`, `vite.config.js`, `.gitignore`가 존재하고 요구된 기본값이 포함되어 있다.

### 엣지 케이스

- 개발자가 글로벌 환경(예: Manifest V2 vs V3)을 명시하지 않은 경우: 기본은 Manifest V3으로 가정(Assumption에 기록).
- 로컬 개발에서 확장 API 접근(브라우저 확성 특성 상)이 제한되는 환경: dev build → 수동으로 확장에 로드하여 테스트 권장.

## 요구사항 *(기능적, 검증 가능)*

### Functional Requirements

- **FR-001**: 저장소는 React 기반의 팝업 및 탭패널 UI 스캐폴드를 제공해야 한다.
- **FR-002**: 제공된 스캐폴드는 로컬에서 dev 서버로 빠르게 실행하고 확장에 로드하여 UI를 검증할 수 있어야 한다.
- **FR-003**: `manifest.json` 파일이 루트 또는 확장 빌드 위치에 존재하고, 기본 필수 필드를 포함해야 한다(예: name, version, manifest_version, action/permissions 등).
- **FR-004**: 프로젝트 루트에 `.gitignore`가 있어야 하며, `node_modules/`와 `dist/`가 반드시 포함되어야 한다.
- **FR-005**: 소스 파일(특히 manifest에 명시된 JS/TS)은 제공된 빌드 설정을 통해 번들링 가능해야 하며, 빌드 구성 파일이 포함되어야 한다.
- **FR-006**: Biome 설정 파일(`.biomerc` 또는 `biome.config.*`)이 루트에 위치하고, `format`/`check` 스크립트를 `package.json`에 정의해야 한다.
 - **FR-006**: Biome 설정 파일(`.biomerc` 또는 `biome.config.*`)이 루트에 위치하고, `format`/`check` 스크립트를 `package.json`에 정의해야 한다. `format` 스크립트는 자동 적용 모드(`biome format --apply`)로 구성한다.
- **FR-007**: 패키지 매니저 스크립트로 `dev`, `build`, `format`, `check`(biome 기반)를 제공해야 한다.
- **FR-004**: `manifest.json` 파일이 루트 또는 확장 빌드 위치에 존재하고, 기본 필수 필드를 포함해야 한다(예: name, version, manifest_version, action/permissions 등).
- **FR-005**: 프로젝트 루트에 `.gitignore`가 있어야 하며, `node_modules/`와 `dist/`가 반드시 포함되어야 한다.
- **FR-006**: 모든 소스 파일(특히 manifest에 명시된 JS/TS)은 Vite를 통해 번들링 가능해야 하며, `vite.config.js`(또는 `vite.config.ts`)가 포함되어야 한다.
- **FR-007**: Biome 설정 파일(`.biomerc` 또는 `biome.config.*`)이 루트에 위치하고, `format`/`check` 스크립트를 `package.json`에 정의해야 한다.
- **FR-008**: 패키지 매니저 스크립트로 `dev`, `build`, `format`, `check`(biome 기반)를 제공해야 한다.

### Key Entities

- **manifest.json**: 확장 메타데이터(이름, 버전, 권한, action 등). 빌드 과정에서 최종 번들과 연결된다.
- **popup UI**: `popup.html` + 대응되는 JS/TS 모듈(React 또는 순수 버전).
- **tabpanel UI**: `tabpanel.html` + 대응되는 JS/TS 모듈.
- **빌드 아티팩트**: `dist/`에 생성되는 번들 파일들.
- **개발 툴 설정**: `vite.config.*`, `.biomerc`, `tailwind.config.*`, `postcss.config.*`, `tsconfig.json`, `package.json` 스크립트.

## 성공 기준 *(측정 가능, 기술-중립적)*

- **SC-001**: 개발자가 빈 저장소를 클론한 후 5분 이내에 로컬에서 dev 서버를 시작하고 팝업 UI를 볼 수 있다(설치 및 실행 가이드 포함).
- **SC-002**: `feat/react`와 `feat/pure` 브랜치 각각에서 `build` 명령이 성공적으로 실행되고, 생성된 아티팩트를 브라우저 확장으로 로드하여 팝업/탭패널이 동작한다.
- **SC-003**: CI(또는 로컬)에서 `biome check`가 통과되며, 포맷 위반 시 PR이 차단되도록 설정 문서가 제공된다.
- **SC-004**: `manifest.json`이 명시된 필수 필드를 갖추고 있으며, 빌드 설정(`vite.config`)을 통해 manifest에 기술된 파일이 번들링된다.

## 가정(Assumptions)

- Manifest 버전은 명시되지 않았으므로 기본값은 Manifest V3으로 가정합니다.
- 사용자는 Node.js 환경(권장 LTS 버전)을 가지고 있으며, 로컬에 브라우저 확장 로딩 권한이 있습니다.

## Implementation Notes (기술적 선택 사항, 참고용)

아래 항목들은 사용자의 요청에 따른 구현 권장 스택으로, 사양의 주요(비즈니스) 요구사항을 설명하기 위한 참고용입니다. 사양 본문은 기술-중립적으로 유지되었습니다.

- 번들러/개발 서버: Vite
- UI: React 기반 (popup 및 tabpanel 구현)
- 스타일/컴포넌트: Tailwind CSS 및 shadcn/ui 규칙 권장
- 언어/모듈 형식: TypeScript, ESM 모듈
- 포맷/린트: Biome (루트 `.biomerc` 또는 `biome.config.*`)
- 빌드 구성 예시 파일: `vite.config.js` (또는 `vite.config.ts`)

이 섹션은 구현 단계에서 개발자가 참고하도록 포함되며, 검토 후 변경 가능합니다.

## 제약(Constraints)

- README 및 스펙 문서는 한국어로 작성합니다(프로젝트 헌법 준수). 공개 문서는 영어 버전도 제공합니다.
- 포맷/린트는 Biome으로 일원화합니다.

## 산출물(Deliverables)

- `feat/react` 브랜치: Vite + React + TypeScript 기반 샘플 소스(팝업/탭패널), `vite.config.*`, `tailwind` 설정, `package.json` 스크립트, Biome 설정, `manifest.json` 기본값.
- `feat/pure` 브랜치: React 관련 의존성 제거한 순수 HTML/TypeScript 샘플 소스, 동일한 `manifest.json` 및 빌드 설정(필요 시 경량 빌드 설정).
- 공통: `.gitignore`, `.biomerc`(또는 `biome.config.*`), `README.ko.md` 및 `README.en.md`(간단 가이드)

## 다음 단계

1. 이 사양을 검토하여 명확하지 않은 부분(예: Manifest 세부 권한 목록, CI 환경)을 확정합니다.
2. `/speckit.plan`을 실행하여 구현 계획(디렉터리 구조, 상세 작업 목록)을 생성합니다

## Clarifications

### Session 2025-10-12

- Q: Should the `format` script in `package.json` automatically apply formatting changes to files, or only check and report issues? → A: Automatically apply formatting (`biome format --apply`)

```
