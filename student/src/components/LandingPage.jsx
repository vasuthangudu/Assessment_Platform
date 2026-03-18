import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, #f8fafc, #eef2ff);
        }

        /* Navbar */
        .logo {
          font-weight: 700;
          font-size: 18px;
          color: #1e3a8a;
        }

        .nav-links a {
          margin-right: 20px;
          color: #6b7280;
          text-decoration: none;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: #2563eb;
        }

        .sign-btn {
          border: 1px solid #d1d5db;
          padding: 6px 14px;
          border-radius: 8px;
          background: white;
          transition: 0.3s;
        }

        .sign-btn:hover {
          background: #2563eb;
          color: white;
          box-shadow: 0 0 10px #2563eb;
        }

        /* Hero */
        .hero-title {
          font-size: 42px;
          font-weight: 700;
        }

        .hero-title span {
          color: #2563eb;
        }

        /* Buttons */
        .btn-primary-custom {
          background: #2563eb;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 10px;
          transition: 0.3s;
        }

        .btn-primary-custom:hover {
          transform: scale(1.05);
          box-shadow: 0 0 20px #2563eb;
        }

        .btn-secondary-custom {
          background: #e5e7eb;
          border: none;
          padding: 10px 20px;
          border-radius: 10px;
          transition: 0.3s;
        }

        .btn-secondary-custom:hover {
          background: #2563eb;
          color: white;
          box-shadow: 0 0 15px #2563eb;
        }

        /* Right Premium Dashboard */
        .right-box {
          height: 380px;
          position: relative;
        }

        .blur-bg {
          width: 300px;
          height: 300px;
          background: #bfdbfe;
          filter: blur(60px);
          border-radius: 50%;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }

        .card-ui {
          width: 270px;
          padding: 20px;
          border-radius: 16px;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          top: 40px;

          background: rgba(255,255,255,0.6);
          backdrop-filter: blur(20px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.15);
          transition: 0.4s;
        }

        .card-ui:hover {
          transform: translateX(-50%) scale(1.05);
        }

        .progress {
          height: 8px;
          border-radius: 10px;
          background: #e5e7eb;
        }

        .progress-bar {
          border-radius: 10px;
          background: linear-gradient(90deg, #2563eb, #60a5fa);
        }

        .progress-bar.green {
          background: linear-gradient(90deg, #16a34a, #4ade80);
        }

        .card-title {
          font-weight: 600;
          font-size: 14px;
        }

        .card-value {
          font-size: 18px;
          font-weight: bold;
          color: #2563eb;
        }
      `}</style>

      {/* Navbar */}
      <div className="d-flex justify-content-between p-3">
        <div className="d-flex gap-2">
          ☰ <span className="logo">AssessPro</span>
        </div>

        <div className="nav-links">
          <a href="#">Solutions</a>
          <a href="#">Institutions</a>
          <a href="#">Resources</a>

          <button
            className="sign-btn"
            onClick={() => navigate("/login")}
          >
            Sign In
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="container mt-5">
        <div className="row align-items-center">

          {/* Left */}
          <div className="col-md-6">
            <small className="text-primary fw-bold">
              ACADEMIC EXCELLENCE
            </small>

            <h1 className="hero-title mt-3">
              Online Assessment <br />
              <span>Platform</span>
            </h1>

            <p className="text-muted mt-3">
              Test your knowledge with modern, secure, and premium
              assessment tools designed for professionals.
            </p>

            <div className="mt-4 d-flex gap-3">
              <button className="btn-primary-custom" onClick={() => navigate("/instructions")}>
                Start Test →
              </button>

              <button
                className="btn-secondary-custom"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          </div>

          {/* Right Premium Dashboard */}
          <div className="col-md-6 right-box">
            <div className="blur-bg"></div>

            <div className="card-ui">
              <div className="d-flex justify-content-between">
                <span className="card-title">Dashboard</span>
                <span className="card-value">85%</span>
              </div>

              <hr />

              <small>Section A</small>
              <div className="progress mb-2">
                <div className="progress-bar" style={{ width: "75%" }}></div>
              </div>

              <small>Section B</small>
              <div className="progress mb-2">
                <div className="progress-bar green" style={{ width: "55%" }}></div>
              </div>

              <small>Section C</small>
              <div className="progress">
                <div className="progress-bar" style={{ width: "90%" }}></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}