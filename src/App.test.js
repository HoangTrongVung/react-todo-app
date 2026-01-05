import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders todo list title", () => {
  render(<App />);
  expect(screen.getByText(/todo list/i)).toBeInTheDocument();
});
