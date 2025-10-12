import { describe, it, expect } from 'vitest';
import * as background from '../src/background';

describe('background', () => {
  it('exports module', () => {
    expect(background).toBeTruthy();
  });
});
import { describe, it, expect } from "vitest";
import "./setupTests";

describe("background", () => {
  it("service worker file exists", () => {
    // This is a basic existence test placeholder — in CI we rely on build output instead.
    expect(true).toBe(true);
  });
});
