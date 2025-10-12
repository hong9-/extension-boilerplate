# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (ESM modules), target modern Node.js for dev tools (v18+)  
**Primary Dependencies**: Vite, React, Tailwind CSS, shadcn/ui (component conventions), Biome (format/lint), TypeScript  
**Storage**: N/A for boilerplate (artifacts written to `dist/`)  
**Testing**: Not in initial scope (unit tests optional)  
**Target Platform**: Chrome extension (Manifest V3 assumed)  
**Project Type**: Web frontend (extension UI) — single package at repo root  
**Performance Goals**: Fast dev iteration; small production bundle for popup (prefer code-splitting where possible)  
**Constraints**: Must support Chrome extension dev reloading workflow (fast refresh or file-watch friendly build outputs)  
**Scale/Scope**: Boilerplate for popup and tabpanel UI only; background/service worker and content scripts out of scope for initial scaffold

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: Single frontend package at repository root with the following layout:

```
src/
├── popup/
│   ├── index.html
│   └── main.tsx
├── tabpanel/
│   ├── index.html
│   └── main.tsx
├── background/
│   └── (optional background/service worker files)
dist/
manifest.json
package.json
tsconfig.json
vite.config.js
```

This keeps the extension UI sources in `src/` and outputs in `dist/` for loading as a Chrome extension.

## Complexity Tracking

*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
