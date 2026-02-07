import React, {  useState } from "react";
import QuizContext from "../context/QuizContext";

function LeaderBoard() {
const [data, setData] = useState(() => {
  const res = localStorage.getItem("leaderboardkey");
  return JSON.parse(res) || [];
});



  const clearboard = () => {
    localStorage.removeItem("leaderboardkey");
    setData([]);
  };
  return (
    <div className="container text-center py-5">
      <h2 className="fw-bold mb-4">🏆 Leaderboard</h2>
      {data.length === 0 ? (
        <p className="text-muted">Sorry! No Scoreboard yet ! Play the quiz</p>
      ) : (
        <table className="table table-striped shadow">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((entry, key) => (
              <tr key={key}>
                <td>{key}</td>
                <td>{entry.name}</td>
                <td>{entry.score}</td>
                <td>{entry.percentage}%</td>
                <td>{entry.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button onClick={clearboard} className="btn btn-danger mt-3">
        Clear Leaderboard
      </button>
    </div>
  );
}

export default LeaderBoard;
