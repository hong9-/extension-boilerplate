import path from "node:path";
import copy from "rollup-plugin-copy";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  build: {
    outDir: "dist",
    rollupOptions: {
      // Use keys that map to desired output paths.
      // 'popup/index' -> dist/popup/index.html
      input: {
        "popup/index": path.resolve(__dirname, "src/popup/index.html"),
        "tabpanel/index": path.resolve(__dirname, "src/tabpanel/index.html"),
        background: path.resolve(__dirname, "src/background/index.ts"),
        contentScript: path.resolve(__dirname, "src/contentScript/index.ts"),
      },
      output: {
        // Keep entry JS next to their HTML (e.g. dist/popup/index.js) and
        // emit background/contentScript at dist/background.js, dist/contentScript.js
        entryFileNames: (chunkInfo) => {
          // chunkInfo.name may contain slashes (e.g. 'popup/index')
          return `${chunkInfo.name}.js`;
        },
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
      plugins: [
        // Copy manifest and icons into dist so the dist folder is a self-contained extension
        copy({
          targets: [
            { src: "manifest.json", dest: "dist" },
            { src: "icons/*", dest: "dist/icons" },
          ],
          hook: "writeBundle",
        }),
      ],
    },
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
}));
