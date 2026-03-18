import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function TestPage() {
  const navigate = useNavigate();

  const questions = [
    {
      q: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "Hyperlinks and Text Markup Language",
        "Home Tool Markup Language",
        "Hyperactive Textual Main Language"
      ],
      answer: 0
    },
    {
      q: "What does CSS stand for?",
      options: [
        "Cascading Style Sheets",
        "Creative Style System",
        "Computer Style Sheet",
        "Colorful Style Sheet"
      ],
      answer: 0
    }
  ];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({});
  const [review, setReview] = useState({});
  const [time, setTime] = useState(2700);

  // ✅ TIMER WITH AUTO SUBMIT
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        if (prev === 1) {
          handleSubmit(); // auto submit
        }
        return prev > 0 ? prev - 1 : 0;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const m = Math.floor(time / 60);
    const s = time % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // ✅ SUBMIT FUNCTION
  const handleSubmit = () => {
    let score = 0;

    questions.forEach((q, i) => {
      if (selected[i] === q.answer) score++;
    });

    localStorage.setItem("score", score);
    localStorage.setItem("questions", JSON.stringify(questions));
    localStorage.setItem("answers", JSON.stringify(selected));

    navigate("/result");
  };

  return (
    <>
      <style>{`
        body {
          background: #f3f4f6;
          font-family: 'Inter', sans-serif;
        }

        .header {
          display: flex;
          justify-content: space-between;
          padding: 15px 30px;
          background: white;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

        .timer {
          background: #e0f2fe;
          padding: 5px 12px;
          border-radius: 8px;
        }

        .main {
          padding: 30px;
        }

        .question-box {
          background: white;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
        }

        .option {
          background: #f9fafb;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 10px;
          cursor: pointer;
          transition: 0.3s;
        }

        .option:hover {
          background: #e0f2fe;
          transform: scale(1.02);
        }

        .selected {
          background: #2563eb;
          color: white;
          box-shadow: 0 0 10px #2563eb;
        }

        .btn-glow {
          background: #2563eb;
          color: white;
          border: none;
          padding: 8px 20px;
          border-radius: 8px;
          transition: 0.3s;
        }

        .btn-glow:hover {
          box-shadow: 0 0 15px #2563eb;
          transform: scale(1.05);
        }

        .review-btn {
          background: #a78bfa;
          color: white;
        }

        .sidebar {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
        }

        .qmap {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
        }

        .qbox {
          padding: 8px;
          text-align: center;
          border-radius: 6px;
          background: #e5e7eb;
          cursor: pointer;
          transition: 0.3s;
        }

        .qbox:hover {
          background: #93c5fd;
        }

        .answered {
          background: #22c55e !important;
          color: white;
        }

        .reviewed {
          background: #a78bfa !important;
          color: white;
        }

        .current {
          border: 2px solid #2563eb;
        }
      `}</style>

      {/* HEADER */}
      <div className="header">
        <h5>AssessPro</h5>
        <div className="d-flex gap-3">
          <div className="timer">⏱ {formatTime()}</div>
          <button className="btn-glow" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>

      <div className="main container-fluid">
        <div className="row">

          {/* LEFT */}
          <div className="col-md-8">
            <div className="question-box">
              <p className="text-muted">
                Question {current + 1} of {questions.length}
              </p>

              <h5>{questions[current].q}</h5>

              <div className="mt-4">
                {questions[current].options.map((opt, i) => (
                  <div
                    key={i}
                    className={`option ${
                      selected[current] === i ? "selected" : ""
                    }`}
                    onClick={() =>
                      setSelected({ ...selected, [current]: i })
                    }
                  >
                    {String.fromCharCode(65 + i)}. {opt}
                  </div>
                ))}
              </div>

              <div className="mt-4 d-flex justify-content-between">
                <button
                  className="btn-glow"
                  onClick={() => setCurrent(prev => Math.max(prev - 1, 0))}
                >
                  ← Previous
                </button>

                <div>
                  <button
                    className="btn-glow review-btn me-2"
                    onClick={() =>
                      setReview({ ...review, [current]: true })
                    }
                  >
                    Mark for Review
                  </button>

                  <button
                    className="btn-glow"
                    onClick={() =>
                      setCurrent(prev =>
                        Math.min(prev + 1, questions.length - 1)
                      )
                    }
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-md-4">
            <div className="sidebar">

              <h6>Question Map</h6>

              <div className="qmap mt-3">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`qbox 
                      ${selected[i] !== undefined ? "answered" : ""}
                      ${review[i] ? "reviewed" : ""}
                      ${current === i ? "current" : ""}
                    `}
                    onClick={() => setCurrent(i)}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 text-white"
                style={{ background: "#2563eb", borderRadius: "10px" }}>
                <h6>Need Help?</h6>
                <p style={{ fontSize: "12px" }}>
                  Contact proctor during exam
                </p>
                <button className="btn btn-light btn-sm">
                  Call Proctor
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}