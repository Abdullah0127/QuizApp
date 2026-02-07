import React from "react";

function QuestionCard({ question, option, onselect }) {
  return (
    <div className="card shadow p-4">
      <h4 className="fw-semibold">{question}</h4>
      <div className="mt-3">
        {option.map((opt, i) => (
            <button 
              className="btn btn-outline-primary w-100 mt-2"
              key={i}
              onClick={() => onselect(opt)}
            >
              {opt}
            </button>
          ))}
      </div>
    </div>
  );
}

export default QuestionCard;
