import React from 'react';
import { render, screen } from '@testing-library/react';
import Button from '../src/components/ui/Button';

test('Button renders children', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
import React from "react";
import { render, screen } from "@testing-library/react";
import Button from "../src/components/ui/Button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });
});
