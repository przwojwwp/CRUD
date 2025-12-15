import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders welcome heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/Welcome to My React CRUD App/i);
  expect(headingElement).toBeInTheDocument();
});
