/* biome-disable lint/suspicious/noExplicitAny */
import "./setupTests";
import { describe, it, expect, vi } from "vitest";

describe("background integration", () => {
  it("registers onInstalled listener when module loads", async () => {
    // Reset module registry so the background module executes anew
    vi.resetModules();
    const addListener = vi.fn();
    // ensure chrome mock is present and spy on onInstalled.addListener
    (globalThis as any).chrome = (globalThis as any).chrome ?? {};
    (globalThis as any).chrome.runtime = (globalThis as any).chrome.runtime ?? {};
    (globalThis as any).chrome.runtime.onInstalled = { addListener };

    // Import the background module to trigger registration
    await import("../src/background/index.ts");

    expect(addListener).toHaveBeenCalled();
  });
});
