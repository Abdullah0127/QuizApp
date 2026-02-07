import React, { useContext,useEffect } from "react";
import Timer from "../components/Timer";
import Progressbar from "../components/Progressbar";
import QuestionCard from "../components/QuestionCard";
import QuizContext from "../context/QuizContext";
import { useNavigate } from "react-router-dom";

import useTimer from "../hook/useTimer";

function Quiz() {
  const { state, dispatch } = useContext(QuizContext);
  const { index, questions } = state;
  const navigate = useNavigate();
  const {time, reset} = useTimer(15)

 useEffect(() => {
  if (time === 0) {
    
    dispatch({ type: "Answer", payload: false });
    reset();
  }
 
}, [time, dispatch,reset]);


 


  if (!questions || questions.length === 0) {
    return <h2 className="text-center mt-5">Loading Questions...</h2>;
  }
    if(index >= questions.length){
    dispatch({type: "FINISH"})
    navigate("/result")
    return null;
  }

  const current = questions[index];

  const handleSelect = (option) => {
    dispatch({ type: "Answer", payload: option === current.answer });
    reset();
  };

  return (
    <div className="container mt-4">
      <Timer time= {time}/>
      <Progressbar current={index} total={questions.length} />
      <QuestionCard
        question={current.question}
        option={current.options} 
        onselect={handleSelect}
      />
    </div>
  );
}

export default Quiz;
