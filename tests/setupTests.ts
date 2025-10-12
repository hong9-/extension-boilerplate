import "@testing-library/jest-dom";

// Minimal mock for the Chrome extension APIs used by the background script.
// Tests run in jsdom where `chrome` is not defined, so provide a no-op stub.
(globalThis as any).chrome = {
  runtime: {
    onInstalled: {
      addListener: (_cb: (...args: any[]) => void) => {
        // no-op: tests don't need to trigger the listener.
      },
    },
  },
};
import "@testing-library/jest-dom";
