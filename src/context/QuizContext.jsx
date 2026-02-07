import React, { useReducer } from "react";
import { createContext } from "react";
import questions from "../data/data.json"

const QuizContext = createContext();
export default QuizContext;

export function QuizProvider({ children }) {
  const initialState = {
    username: "",
    index: 0,
    score: 0,
    completed: false,
    questions
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "SET_NAME":
        return {
          ...state,
          username: action.payload,
        };
      case "Answer":
          return {
                ...state,
                score: action.payload ? state.score + 1 : state.score,
                index: state.index + 1
            }
      case "Finish":
        return {
          ...state,
          completed: true,
        };

      case "reset":
        return {
          ...initialState,
          questions: state.questions,
        };

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}
