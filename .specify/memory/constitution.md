<!--
	Sync Impact Report
	- Version change: TODO(unknown) -> 1.1.0
	- Modified principles: Added explicit language policy (documents must be primarily Korean)
	- Added sections: Language Policy, Linting/Formatting (Biome)
	- Removed sections: none
	- Templates checked: .specify/templates/plan-template.md ✅, spec-template.md ✅, tasks-template.md ✅
	- Follow-ups: RATIFICATION_DATE missing (TODO)
-->

# Extension Boilerplate Constitution

## Core Principles

### I. Primary Authoring Language: Korean (NON-NEGOTIABLE)
모든 저장소 문서(사양, 작업 지시, 정책 문서 포함)는 기본적으로 한국어로 작성하고 관리합니다.
- 범위: `/specs`, `/docs`, `.specify` 템플릿에서 생성되는 모든 출력물.
- 예외: 외부 배포용 문서(예: 공개 README, 패키지 설명서) 또는 국제 협업 시 영어 문서가 필요하면 해당 파일은 영어로 제공할 수 있으며, 동일한 디렉터리에 한국어 번역본을 함께 둡니다.
- 파일명/메타: 번역본은 명확한 접미사를 사용합니다. 예: `README.en.md`, `README.ko.md`.

Rationale: 프로젝트의 주 개발자 및 주요 독자층이 한국어인 경우, 일관된 주 언어 정책은 유지관리성과 의사소통을 개선합니다.

### II. Bilingual Public Docs: README (EN / KO)
저장소 루트의 `README.md`는 영어와 한국어 둘 다 제공해야 합니다. 영어/한국어 둘 다 포함시키거나 `README.en.md`와 `README.ko.md` 같이 분리하여 제공할 수 있습니다.

Rationale: 공개 가이드(예: 설치, 기여 방법)는 글로벌 독자도 참조하므로 영어 버전을 반드시 포함해야 합니다.

### III. Tooling & Formatting: Biome (MUST)
저장소 전반의 코드 및 문서 포맷/린트는 Biome으로 관리합니다.
- 루트에 Biome 설정 파일을 두고(`.biomerc` 또는 `biome.config.*`) 모든 서브프로젝트가 동일 규칙을 상속하도록 구성합니다.
- 개발자는 커밋 전에 `biome format` 및 `biome check`를 실행해야 합니다.
- CI 파이프라인은 Biome 검사 단계를 포함해야 합니다 (예: `biome check` 및 `biome format --check`).

Rationale: 통일된 포맷/린트 도구는 코드 품질과 문서 일관성을 유지합니다. Biome은 JS/TS 및 Markdown을 지원하므로 문서 포맷에도 적용합니다.

### IV. Test-First Where Applicable (SHOULD)
핵심 로직·계약·데이터 모델 변경에 대해서는 테스트 우선 접근을 권장합니다. 모든 새로운 또는 변경된 API 계약은 자동화된 테스트로 보호되어야 합니다.

Rationale: 회귀와 계약 충돌을 줄이기 위해 테스트 우선 개발을 권장합니다.

### V. Simplicity & Minimal Dependencies (SHOULD)
구현 시 불필요한 의존성 추가를 최소화합니다. 외부 라이브러리는 명확한 이유와 보안/유지관리 검증을 통해 도입합니다.

Rationale: 확장성과 보안·빌드 단순성을 지키기 위함입니다.

## Language & Tooling Constraints

- 기본 문서 언어: 한국어.
- 공개/배포용 문서: 반드시 영어 버전 제공.
- 포맷/린트: Biome.
- 코드: 타입스크립트/자바스크립트를 사용하는 경우 ESM 모듈 방식을 선호합니다(프로젝트 정책에 따라 명시).

## Development Workflow

- 브랜치 전략: 기능별 브랜치 사용(예: `feat/*`).
- PR 요구사항: 모든 PR은 관련 문서(한국어)를 업데이트해야 하며 Biome 검사를 통과해야 합니다.
- 리뷰: 최소 한 명의 리뷰어가 승인해야 병합 가능합니다.

## Governance

- 헌법(이 문서)은 저장소의 관행 및 템플릿에 우선합니다. 명시적 예외는 이 헌법에 기록하고 승인 절차를 따라야 합니다.
- 수정 절차: 헌법 수정은 이슈로 제안하고(문서화) 메인테이너 1인 이상의 동의 후, 마이그레이션 계획을 포함한 PR로 제출합니다.
- 비호환(major) 변경은 명확한 마이그레이션 가이드를 포함해야 합니다.

**Version**: 1.1.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2025-10-12