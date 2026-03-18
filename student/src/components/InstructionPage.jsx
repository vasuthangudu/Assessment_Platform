import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

export default function InstructionPage() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        body {
          background: #f3f4f6;
          font-family: 'Inter', sans-serif;
        }

        .main-container {
          padding: 40px;
        }

        .title {
          font-size: 32px;
          font-weight: 700;
        }

        .subtitle {
          color: #6b7280;
          font-size: 14px;
        }

        /* LEFT CARDS */
        .card-box {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          transition: 0.3s;
        }

        .card-box:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }

        .mini-card {
          background: white;
          border-radius: 12px;
          padding: 15px;
          text-align: center;
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          transition: 0.3s;
        }

        .mini-card:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        }

        .mini-value {
          font-size: 20px;
          font-weight: bold;
        }

        .mini-label {
          font-size: 12px;
          color: gray;
        }

        /* RIGHT PANEL */
        .right-panel {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.1);
          transition: 0.3s;
        }

        .right-panel:hover {
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
        }

        .rule {
          display: flex;
          gap: 15px;
          margin-bottom: 20px;
        }

        .icon {
          font-size: 20px;
          color: #2563eb;
        }

        .rule-title {
          font-weight: 600;
        }

        .rule-desc {
          font-size: 13px;
          color: gray;
        }

        /* BUTTONS */
        .start-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 10px 25px;
          border-radius: 8px;
          transition: 0.3s;
        }

        .start-btn:hover {
          box-shadow: 0 0 20px #2563eb;
          transform: scale(1.05);
        }

        .back-btn {
          background: #e5e7eb;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          margin-left: 10px;
          transition: 0.3s;
        }

        .back-btn:hover {
          background: #d1d5db;
          transform: scale(1.05);
        }

        .footer-text {
          font-size: 12px;
          color: gray;
          margin-top: 15px;
        }
      `}</style>

      <div className="main-container container">

        {/* Heading */}
        <h2 className="title">Exam Instructions</h2>
        <p className="subtitle">
          Please review the following parameters and behavioral guidelines carefully before initiating your assessment.
        </p>

        <div className="row mt-4">

          {/* LEFT SIDE */}
          <div className="col-md-4">

            {/* System Status */}
            <div className="card-box mb-3">
              <small className="text-muted">● SYSTEM STATUS</small>

              <div className="mt-3">
                <p>📷 Camera Check ✔</p>
                <p>🌐 Network Latency 14ms</p>
                <p>🔒 Browser Lock 🔐</p>
              </div>
            </div>

            {/* Mini Cards */}
            <div className="row g-3">
              <div className="col-6">
                <div className="mini-card">
                  <div className="mini-value">30</div>
                  <div className="mini-label">MINUTES</div>
                </div>
              </div>

              <div className="col-6">
                <div className="mini-card">
                  <div className="mini-value">30</div>
                  <div className="mini-label">QUESTIONS</div>
                </div>
              </div>

              <div className="col-6">
                <div className="mini-card">
                  <div className="mini-value">1.0</div>
                  <div className="mini-label">PER MARK</div>
                </div>
              </div>

              <div className="col-6">
                <div className="mini-card">
                  <div className="mini-value">0</div>
                  <div className="mini-label">NEGATIVES</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-md-8">
            <div className="right-panel">

              <h5 className="mb-4">Proctoring Rules & Behavior</h5>

              <div className="rule">
                <div className="icon">🔄</div>
                <div>
                  <div className="rule-title">Do not refresh</div>
                  <div className="rule-desc">
                    Refreshing or navigating away will terminate your session.
                  </div>
                </div>
              </div>

              <div className="rule">
                <div className="icon">⏱</div>
                <div>
                  <div className="rule-title">Timer auto-submits</div>
                  <div className="rule-desc">
                    Your test will auto submit after time ends.
                  </div>
                </div>
              </div>

              <div className="rule">
                <div className="icon">👁</div>
                <div>
                  <div className="rule-title">Environment Control</div>
                  <div className="rule-desc">
                    Ensure proper lighting and no distractions.
                  </div>
                </div>
              </div>

              <div className="rule">
                <div className="icon">📶</div>
                <div>
                  <div className="rule-title">Device Connectivity</div>
                  <div className="rule-desc">
                    Maintain stable internet connection.
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-4">
                <button
                  className="start-btn"
                  onClick={() => navigate("/test")}
                >
                  Start Exam →
                </button>

                <button
                  className="back-btn"
                  onClick={() => navigate("/")}
                >
                  Back
                </button>
              </div>

              <div className="footer-text">
                By clicking "Start Exam", you agree to the academic integrity policy.
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}