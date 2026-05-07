import React from "react";

const EmojiDisplay: React.FC<{ emoji: string }> = ({ emoji }) => (
  <span style={{ fontSize: "2rem" }}>{emoji}</span>
);

export default EmojiDisplay;
