import React, { useContext, useEffect, useState } from "react";
import QuestionsData from "../data/QuestionsData";
import { DataContext } from "../App";

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const { setAppState, score, setScore } = useContext(DataContext);

  const handleButton = (value) => {
    if (value === QuestionsData[currentQuestion].answer) {
      setScore(score + 1);
    }

    setCurrentQuestion(currentQuestion + 1);

    if (currentQuestion >= QuestionsData.length - 1) {
      setAppState("score");
    }
  };

  useEffect(() => {
    setScore(0);
    setCurrentQuestion(0);
  }, [setScore, setCurrentQuestion]);

  return (
    <div className="quiz">
      <h1>{QuestionsData[currentQuestion].question}</h1>
      <div className="choice">
        <button onClick={() => handleButton("A")}>
          {QuestionsData[currentQuestion].A}
        </button>
        <button onClick={() => handleButton("B")}>
          {QuestionsData[currentQuestion].B}
        </button>
        <button onClick={() => handleButton("C")}>
          {QuestionsData[currentQuestion].C}
        </button>
        <button onClick={() => handleButton("D")}>
          {QuestionsData[currentQuestion].D}
        </button>
      </div>
      <p>
        {currentQuestion + 1} / {QuestionsData.length}
      </p>
    </div>
  );
};

export default Quiz;
