import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import EmojiVoting from "../components/organisms/EmojiVoting";
import Results from "../components/organisms/Results";

const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));

interface RoutesConfigProps {
  votes: { [key: string]: number };
  setVotes: React.Dispatch<React.SetStateAction<{ [key: string]: number }>>;
}

const RoutesConfig: React.FC<RoutesConfigProps> = ({votes, setVotes}) => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/vote" element={<EmojiVoting votes={votes} setVotes={setVotes} />} />
    <Route path="/results" element={<Results votes={votes} />} />
    <Route
      path="/about"
      element={
        <Suspense fallback={<div>Loading...</div>}>
          <About />
        </Suspense>
      }
    />
    <Route
      path="/contact"
      element={
        <Suspense fallback={<div>Loading...</div>}>
          <Contact />
        </Suspense>
      }
    />
  </Routes>
);

export default RoutesConfig;
