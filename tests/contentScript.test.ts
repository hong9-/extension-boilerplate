import { describe, it, expect } from 'vitest';

describe('contentScript', () => {
  it('sanity - runs', () => {
    expect(true).toBe(true);
  });
});
import { describe, expect, it } from "vitest";
import "./setupTests";

describe("contentScript", () => {
  it("dummy DOM manipulation works", () => {
    const div = document.createElement("div");
    div.id = "test-badge";
    document.body.appendChild(div);
    expect(document.getElementById("test-badge")).not.toBeNull();
  });
});
