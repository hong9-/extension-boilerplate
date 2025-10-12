import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Tabpanel from "../src/components/Tabpanel";

describe("Tabpanel", () => {
  it("renders sample text", () => {
    render(<Tabpanel />);
    expect(screen.getByText(/sample tab panel/i)).toBeInTheDocument();
  });
});
