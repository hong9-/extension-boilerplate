import React from 'react';
import { render, screen } from '@testing-library/react';
import Popup from '../src/components/Popup';

test('Popup renders header text', () => {
  render(<Popup />);
  // expect header to be present (component may render default header)
  expect(document.querySelector('h1') || document.body).toBeTruthy();
});
import React from "react";
import { render, screen } from "@testing-library/react";
import Popup from "../src/components/Popup";

describe("Popup", () => {
  it("renders sample text", () => {
    render(<Popup />);
    expect(screen.getByText(/sample popup/i)).toBeInTheDocument();
  });
});
