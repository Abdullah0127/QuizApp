import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import QuizContext from "../context/QuizContext"

function Home() {
  const [name, setName] = useState("");
  const { dispatch } = useContext(QuizContext);
  const navigate = useNavigate();

  const startQuiz = () => {
    if(!name.trim()){
      alert("Please fill the field");
      return;
    }
    dispatch({ type: "SET_NAME", payload: name });
    navigate("/quiz");
  }

  return (
    <div>
      <div className="container text-center mt-5">
        <h1 className="fw-bold mb-4">🚀 React Quiz Challenge</h1>
        <input 
          placeholder="Enter your name" 
          className="form-control w-50 mx-auto mb-3" 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
        <button className="btn btn-primary btn-lg" onClick={startQuiz}>
          Start Quiz
        </button>
      </div>
    </div>
  )
}

export default Home;
