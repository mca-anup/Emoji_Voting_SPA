import { render, screen, fireEvent } from "@testing-library/react";
import EmojiVoting from "../../components/organisms/EmojiVoting";

test("increments vote count when button clicked", () => {
  render(<EmojiVoting />);
  const rocketButton = screen.getByText("🚀");
  fireEvent.click(rocketButton);
  fireEvent.click(rocketButton);
  expect(screen.getByText("🚀: 2")).toBeInTheDocument();
});
