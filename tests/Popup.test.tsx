import { describe, it, expect } from "vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import Popup from "../src/components/Popup";

describe("Popup", () => {
  it("renders sample text", () => {
    render(<Popup />);
    expect(screen.getByText(/sample popup/i)).toBeInTheDocument();
  });
});
