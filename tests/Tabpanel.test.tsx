import React from 'react';
import { render, screen } from '@testing-library/react';
import Tabpanel from '../src/components/Tabpanel';

test('Tabpanel renders', () => {
  render(<Tabpanel />);
  expect(document.body).toBeTruthy();
});
import React from "react";
import { render, screen } from "@testing-library/react";
import Tabpanel from "../src/components/Tabpanel";

describe("Tabpanel", () => {
  it("renders sample text", () => {
    render(<Tabpanel />);
    expect(screen.getByText(/sample tab panel/i)).toBeInTheDocument();
  });
});
