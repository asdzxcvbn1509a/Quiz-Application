import React, { useContext } from "react";
import { DataContext } from "../App";
import QuestionsData from "../data/QuestionsData";

const Score = () => {
  const { score, setAppState } = useContext(DataContext);
  return (
    <div className="score">
      <h1>Score</h1>
      <h2>
        {score} / {QuestionsData.length}
      </h2>
      <button onClick={() => setAppState("menu")}>Start Quiz Again</button>
    </div>
  );
};

export default Score;
