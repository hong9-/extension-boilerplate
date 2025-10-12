import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "../src/components/ui/Button";

describe("Button interactions", () => {
  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handle = vi.fn();
    render(<Button onClick={handle}>Press</Button>);
    await user.click(screen.getByText(/press/i));
    expect(handle).toHaveBeenCalled();
  });
});
