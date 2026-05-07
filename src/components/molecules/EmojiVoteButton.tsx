import React from "react";
import Button from "../atoms/Button";
import EmojiDisplay from "../atoms/EmojiDisplay";

interface Props {
  emoji: string;
  onVote: () => void;
}

const EmojiVoteButton: React.FC<Props> = ({ emoji, onVote }) => (
  <Button onClick={onVote}>
    <EmojiDisplay emoji={emoji} />
  </Button>
);

export default EmojiVoteButton;
