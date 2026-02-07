import React, { useContext, useEffect, useRef } from "react";
import QuizContext from "../context/QuizContext";
import { Link } from "react-router-dom";

function Result() {
  const { state, dispatch } = useContext(QuizContext);
  const { username, score, questions } = state;
  const didSave = useRef(false);

  // get fallback from localStorage
  const storedState = JSON.parse(localStorage.getItem("quizState")) || {};

  useEffect(() => {
    // do nothing if already saved or no quiz played
    if (didSave.current) return;
    if (!username || !questions.length) return;

    didSave.current = true;

    const percentage = Math.round((score / questions.length) * 100);

    const newEntry = {
      name: username,
      score,
      percentage,
      date: new Date().toLocaleString(),
    };

    // save leaderboard
    const res = localStorage.getItem("leaderboardkey");
    const data = res ? JSON.parse(res) : [];
    const updated = [...data, newEntry].sort((a, b) => b.score - a.score);
    localStorage.setItem("leaderboardkey", JSON.stringify(updated));

    // save quiz state to persist reload
    localStorage.setItem("quizState", JSON.stringify(state));

    // ❌ remove setStoredState entirely — no more warning
  }, [username, score, questions, state]);

  // use either current state or localStorage fallback
  const displayName = username || storedState.username || "Unknown";
  const displayScore = score || storedState.score || 0;

  return (
    <div className="container text-center mt-5">
      <div className="card shadow p-5">
        <h2 className="fw-bold mb-3">🎉 Quiz Completed!</h2>
        <h4>{displayName}, your score is:</h4>
        <h1 className="text-success">{displayScore}</h1>
        <div className="d-flex justify-content-center gap-3 mt-4">
          <Link to="/leaderboard" className="btn btn-primary">
            View Leaderboard
          </Link>
          <Link
            to="/"
            onClick={() => {
              dispatch({ type: "reset" });
              localStorage.removeItem("quizState"); // clear temp quiz state
            }}
            className="btn btn-warning"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Result;
