import React, { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import RoutesConfig from "./routes/routes";
import MainLayout from "./components/templates/MainLayout";

const App: React.FC = () => {

  const [votes, setVotes] = useState<{ [key: string]:number }> ({});

  return (
    <Router>
      <MainLayout>
        <RoutesConfig votes={votes} setVotes={setVotes}/>
      </MainLayout>
    </Router>
  );
};

export default App;
