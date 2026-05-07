// components/organisms/EmojiVoting.tsx

import React, { useState } from "react";
import EmojiVoteButton from "../molecules/EmojiVoteButton";
import VoteResultItem from "../molecules/VoteResultItem";
import Heading from "../atoms/Heading";

const emojis = ["😀", "🚀", "❤️"];

const EmojiVoting: React.FC = () => {
  const [votes, setVotes] = useState<{ [key: string]: number }>({});

  const handleVote = (emoji: string) => {
    setVotes((prev) => ({ ...prev, [emoji]: (prev[emoji] || 0) + 1 }));
  };

  return (
    <div>
      <Heading text="Vote for your favorite emoji!" />
      {emojis.map((emoji) => (
        <EmojiVoteButton key={emoji} emoji={emoji} onVote={() => handleVote(emoji)} />
      ))}
      <Heading text="Results:" />
      <ul>
        {emojis.map((emoji) => (
          <VoteResultItem key={emoji} emoji={emoji} count={votes[emoji] || 0} />
        ))}
      </ul>
    </div>
  );
};

export default EmojiVoting;
