# Extension Boilerplate

This project was authored using SpecKit (spec-driven implementation).  
※ 한글 설명은 맨 아래에 있습니다.

## English Quickstart

1. Install dependencies

```bash
npm ci
```

2. Start dev server

```bash
npm run dev
```

3. Build

```bash
npm run build
```

4. Run tests

```bash
npm run test
```

5. Load extension

- Open `chrome://extensions/`, enable Developer mode, Load unpacked → select `dist/`.

---

## 한글 Quickstart

1. 의존성 설치

```bash
npm ci
```

2. 개발 서버 실행

```bash
npm run dev
```

3. 빌드

```bash
npm run build
```

4. 테스트

```bash
npm run test
```

5. 확장 로드 방법

- Chrome에서 `chrome://extensions/` → 개발자 모드 → '압축해제된 확장 프로그램 로드' → `dist/` 폴더 선택

CI: See `.github/workflows/ci.yml` (runs build, biome checks, tests, and uploads coverage)

---

## Dependencies (selected)

This project includes the following key development dependencies (selected highlights):

- `vite` — fast dev server and bundler used to build the extension assets.
- `react`, `react-dom` — UI library used for popup and tabpanel.
- `typescript` — static typing and ESM module support.
- `tailwindcss`, `postcss`, `autoprefixer` — utility-first CSS and postcss pipeline.
- `@biomejs/biome` — formatter/linter used for code style and linting.
- `vitest`, `@testing-library/react`, `@testing-library/jest-dom` — unit testing stack for components.
- `@vitest/coverage-v8` — V8-based coverage provider for vitest.

---

## 의존성 (요약)

주요 개발 의존성 요약:

- `vite` — 개발 서버 및 번들러
- `react`, `react-dom` — UI 프레임워크
- `typescript` — 정적 타입 지원
- `tailwindcss`, `postcss` — 스타일링 도구
- `@biomejs/biome` — 포맷/린트 도구
- `vitest`, `@testing-library/react` — 컴포넌트 테스트
