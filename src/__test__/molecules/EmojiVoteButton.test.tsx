import { render, screen, fireEvent } from "@testing-library/react";
import EmojiVoteButton from "../../components/molecules/EmojiVoteButton";

test("renders emoji button and triggers vote", () => {
  const handleVote = jest.fn();
  render(<EmojiVoteButton emoji="🚀" onVote={handleVote} />);
  fireEvent.click(screen.getByText("🚀"));
  expect(handleVote).toHaveBeenCalledTimes(1);
});
