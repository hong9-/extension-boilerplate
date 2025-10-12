import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Tabpanel from "../src/components/Tabpanel";

describe("Tabpanel component", () => {
  it("renders header, input and ghost button", () => {
    render(<Tabpanel />);
    const heading = screen.getByRole("heading", { name: /Tab Panel/i });
    expect(heading).toBeInTheDocument();
    expect(screen.getByLabelText(/Example input/i)).toBeInTheDocument();
    expect(screen.getByText(/Submit/i)).toBeInTheDocument();
  });
});
describe("Tabpanel", () => {
  it("renders sample text", () => {
    render(<Tabpanel />);
    expect(screen.getByText(/sample tab panel/i)).toBeInTheDocument();
  });
});
