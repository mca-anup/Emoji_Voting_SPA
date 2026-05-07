import React from "react";

interface Props {
  emoji: string;
  count: number;
}

const VoteResultItem: React.FC<Props> = ({ emoji, count }) => (
  <li>
    {emoji}: {count}
  </li>
);

export default VoteResultItem;
