import React, { createContext, useState } from "react";
import Menu from "./components/Menu";
import Quiz from "./components/Quiz";
import Score from "./components/Score";

import "./App.css";

export const DataContext = createContext();

const App = () => {
  const [appState, setAppState] = useState("menu");
  const [score, setScore] = useState(0);

  const checkAppState = () => {
    if (appState === "menu") {
      return <Menu />;
    } else if (appState === "quiz") {
      return <Quiz />;
    } else if (appState === "score") {
      return <Score />;
    }
  };

  return (
    <DataContext.Provider value={{ appState, setAppState, score, setScore }}>
      <div className="app">
        <h1>Quiz Application</h1>
        {checkAppState()}
      </div>
    </DataContext.Provider>
  );
};

export default App;
