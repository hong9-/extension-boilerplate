import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Button from "../src/components/ui/Button";

describe("Button classes", () => {
  it("merges custom className with variant classes", () => {
    render(<Button className="custom">Test</Button>);
    const btn = screen.getByText(/Test/i);
    expect(btn).toHaveClass("custom");
    expect(btn).toHaveClass("bg-blue-500");
  });
});
