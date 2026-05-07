import React from "react";
import { Link } from "react-router-dom";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div>
    <nav style={{ marginBottom: "20px" }}>
      <Link to="/">Home</Link> | <Link to="/vote">Vote</Link> | 
      <Link to="/results">Results</Link> | <Link to="/about">About</Link> | 
      <Link to="/contact">Contact</Link>
    </nav>
    <main>{children}</main>
  </div>
);

export default MainLayout;
