# research.md

## Decisions and Rationale

- Decision: Use Manifest V3 as default.
  - Rationale: Spec and earlier assumptions standardize on MV3 for modern Chrome extensions.
  - Alternatives: Support MV2 (deprecated) — rejected.

- Decision: Use Vite + TypeScript (ESM) + React for popup/tabpanel.
  - Rationale: Fast dev server, modern bundling, and TSX support.

- Decision: Keep `@vitejs/plugin-react` out of default config to avoid ESM/CJS loading issues in basic environments; recommend adding as optional dev dependency when Node supports ESM correctly.
  - Rationale: Observed ESM-only plugin loading problem during local build in this environment.

- Decision: Provide a local lightweight shadcn-like `Button` component instead of pulling the full shadcn/ui stack by default.
  - Rationale: Keeps dependencies minimal while matching requested API surface for samples.

## Resolved Clarifications

- NEEDS_CLARIFICATION: Icon assets location — Resolved: provide `icons/` at repo root and `src/assets/icons/` for development.
