import { render, screen, fireEvent } from "@testing-library/react";
import Button from "../../components/atoms/Button";

test("renders button and triggers click", () => {
  const handleClick = jest.fn();
  render(<Button onClick={handleClick}>Click Me</Button>);
  fireEvent.click(screen.getByText("Click Me"));
  expect(handleClick).toHaveBeenCalledTimes(1);
});
