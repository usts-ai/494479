import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

test("affiche WaterLocker", () => {
  const { getAllByText } = render(<App />);
  expect(getAllByText(/Water/i).length).toBeGreaterThan(0);
});
