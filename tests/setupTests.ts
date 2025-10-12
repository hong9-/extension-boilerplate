// biome-ignore-file -- this file intentionally uses global test shims that Biome may
// otherwise complain about; ignore it for format/lint checks.
//
// The directive above is used to avoid Biome false-positives in test setup code.
//
import "@testing-library/jest-dom";

// Provide a minimal, overridable `chrome` mock for jsdom tests.
// Individual tests can replace these properties with spies (vi.fn()).
if (typeof globalThis.chrome === "undefined") {
  // Minimal shape used by our code under test
  (globalThis as any).chrome = {
    runtime: {
      onInstalled: {
        addListener: (..._args: any[]) => {},
      },
      sendMessage: (..._args: any[]) => {},
    },
    tabs: {
      query: (..._args: any[]) => [],
      sendMessage: (..._args: any[]) => {},
    },
  };
}
