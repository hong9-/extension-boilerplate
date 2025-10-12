import "./setupTests";
import { describe, it, expect } from "vitest";

describe("contentScript integration", () => {
  it("injects a badge into the document body", async () => {
    // reset DOM
    document.body.innerHTML = "";
    // import the content script module to run its top-level code
    await import("../src/contentScript/index.js");
    const badge = document.querySelector("div");
    expect(badge).not.toBeNull();
    expect(badge?.textContent).toMatch(/Extension Active/);
  });
});
