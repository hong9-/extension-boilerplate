# Quickstart — Local Development

1. Install dependencies:

```bash
npm ci
```

2. Start dev server for local module testing (not a full extension load):

```bash
npm run dev
```

3. Build outputs for extension (writes to `dist/`):

```bash
npm run build
```

4. Watch build and produce updated `dist/` on file changes:

```bash
npm run build:watch
```

5. Load the extension in Chrome (Developer mode):
  - Open `chrome://extensions/` → Enable Developer mode → Load unpacked → Select the repo root `dist/` directory (or the repo root if `manifest.json` at root references `dist/*`).
  - When files in `dist/` change, click the "Reload" button in the extensions page to reload the extension.

Note: Automatically reloading Chrome extensions on file changes requires external tooling or Chrome-specific automation; the recommended workflow is `npm run build:watch` paired with the Extensions page reload.
