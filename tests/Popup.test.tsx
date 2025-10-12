import { describe, it, expect } from "vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import Popup from "../src/components/Popup";

describe("Popup component", () => {
  it("renders header and sample content", () => {
    render(<Popup />);
    // target the heading specifically to avoid matching other text nodes
    const heading = screen.getByRole("heading", { name: /Popup/i });
    expect(heading).toBeInTheDocument();
    expect(screen.getByText(/This is a sample popup component./i)).toBeInTheDocument();
    // Button inside popup
    expect(screen.getByText(/Click me/i)).toBeInTheDocument();
  });
});

describe("Popup", () => {
  it("renders sample text", () => {
    render(<Popup />);
    expect(screen.getByText(/sample popup/i)).toBeInTheDocument();
  });
});
