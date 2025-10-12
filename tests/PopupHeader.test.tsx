import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PopupHeader from "../src/popup/components/PopupHeader";

describe("PopupHeader component", () => {
  it("renders the custom header text", () => {
    render(<PopupHeader />);
    expect(screen.getByRole("heading", { name: /Popup \(custom header\)/i })).toBeInTheDocument();
  });
});
