// src/components/atoms/Button.tsx
import React from "react";

interface ButtonPros {
    onClick: () => void;
    children: React.ReactNode
}

const Button: React.FC<ButtonPros> = ({ onClick, children }) => (
<button onClick={onClick}>{children}</button>
);

export default Button;