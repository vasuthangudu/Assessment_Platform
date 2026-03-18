import React from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

export default function ResultPage() {
  const navigate = useNavigate();

  const score = localStorage.getItem("score");
  const questions = JSON.parse(localStorage.getItem("questions")) || [];
  const answers = JSON.parse(localStorage.getItem("answers")) || {};

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text("Exam Result", 20, 20);
    doc.text(`Score: ${score}/${questions.length}`, 20, 30);

    let y = 40;

    questions.forEach((q, i) => {
      doc.text(`${i + 1}. ${q.q}`, 20, y);
      y += 8;

      doc.text(
        `Your Answer: ${q.options[answers[i]] || "Not Answered"}`,
        25,
        y
      );
      y += 8;

      doc.text(`Correct: ${q.options[q.answer]}`, 25, y);
      y += 12;
    });

    doc.save("result.pdf");
  };

  return (
    <div className="result-page">
      <style>{`
        .result-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #1e3a8a, #2563eb);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
        }

        .result-card {
          width: 90%;
          max-width: 900px;
          background: white;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
          animation: fadeIn 0.6s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .title {
          text-align: center;
          margin-bottom: 20px;
        }

        .score-box {
          text-align: center;
          padding: 15px;
          background: #eff6ff;
          border-radius: 10px;
          margin-bottom: 25px;
          font-size: 20px;
          font-weight: bold;
          color: #1e3a8a;
          box-shadow: 0 0 15px rgba(37,99,235,0.3);
        }

        .question {
          padding: 12px;
          border-radius: 10px;
          margin-bottom: 12px;
          background: #f9fafb;
          transition: 0.3s;
        }

        .question:hover {
          transform: scale(1.02);
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        .correct { color: green; font-weight: 500; }
        .wrong { color: red; font-weight: 500; }

        .btn-glow {
          background:#2563eb;
          color:white;
          border:none;
          padding:10px 20px;
          border-radius:10px;
          margin-right:10px;
          transition:0.3s;
        }

        .btn-glow:hover {
          box-shadow:0 0 15px #2563eb;
          transform:scale(1.05);
        }

        .btn-home {
          background:#16a34a;
        }

        .btn-home:hover {
          box-shadow:0 0 15px #16a34a;
        }

        .btn-container {
          margin-top: 20px;
          text-align: center;
        }

      `}</style>

      <div className="result-card">

        <div className="title">
          <h2>🎉 Exam Result</h2>
        </div>

        <div className="score-box">
          Score: {score} / {questions.length}
        </div>

        {/* QUESTIONS */}
        <div>
          {questions.map((q, i) => {
            const isCorrect = answers[i] === q.answer;

            return (
              <div key={i} className="question">
                <p><b>{i + 1}. {q.q}</b></p>

                <p className={isCorrect ? "correct" : "wrong"}>
                  Your Answer: {q.options[answers[i]] || "Not Answered"}
                </p>

                {!isCorrect && (
                  <p className="correct">
                    Correct Answer: {q.options[q.answer]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* BUTTONS */}
        <div className="btn-container">
          <button className="btn-glow" onClick={downloadPDF}>
            📄 Download PDF
          </button>

          <button
            className="btn-glow btn-home"
            onClick={() => navigate("/")}
          >
            ⬅ Back to Home
          </button>
        </div>

      </div>
    </div>
  );
}