import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Tabpanel from "../src/components/Tabpanel";

describe("Tabpanel interactions", () => {
  it("allows typing into the example input", async () => {
    const user = userEvent.setup();
    render(<Tabpanel />);
    const input = screen.getByPlaceholderText(/Type something/i);
    await user.type(input, "hello");
    expect((input as HTMLInputElement).value).toBe("hello");
  });
});
