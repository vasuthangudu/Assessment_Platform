import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        body {
          background: linear-gradient(135deg, #f8fafc, #eef2ff);
          font-family: 'Inter', sans-serif;
        }

        .navbar {
          padding: 15px 30px;
        }

        .logo {
          font-weight: 600;
          color: #1e3a8a;
        }

        .main-container {
          margin-top: 30px;
          padding: 30px;
          border-radius: 16px;
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(20px);
        }

        .left-section small {
          color: #2563eb;
          font-weight: 600;
        }

        .left-section h1 {
          font-size: 38px;
          font-weight: 700;
        }

        .left-section span {
          color: #2563eb;
        }

        .left-section p {
          color: #6b7280;
          margin-top: 15px;
        }

        .academic-card {
          margin-top: 40px;
          height: 160px;
          border-radius: 14px;
          background: linear-gradient(135deg,#9ca3af,#6b7280);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 22px;
          letter-spacing: 2px;
          transition: 0.4s;
        }

        .academic-card:hover {
          transform: scale(1.05);
        }

        .login-box {
          background: white;
          padding: 30px;
          border-radius: 14px;
        }

        .login-box h4 {
          font-weight: 600;
        }

        .form-control {
          height: 45px;
          border-radius: 8px;
        }

        .login-btn {
          margin-top: 15px;
          height: 40px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          width: 100%;
          transition: 0.3s;
        }

        .login-btn:hover {
          box-shadow: 0 0 15px #2563eb;
        }

        .link {
          color: #2563eb;
          cursor: pointer;
          font-weight: 500;
        }

        .footer {
          text-align: center;
          margin-top: 30px;
          font-size: 12px;
          color: #6b7280;
        }
      `}</style>

      {/* Navbar */}
      <div className="d-flex justify-content-between navbar">
        <div className="logo">☰ AssessPro</div>
        <div>
          <span style={{cursor:"pointer"}} onClick={() => navigate("/")}>
            ⬅ Back
          </span>
        </div>
      </div>

      {/* Main */}
      <div className="container">
        <div className="main-container">
          <div className="row">

            {/* LEFT */}
            <div className="col-md-6 left-section">
              <small>ACADEMIC EXCELLENCE</small>

              <h1 className="mt-3">
                The precision <br />
                of a <span>Digital Curator.</span>
              </h1>

              <p>
                Access your high-stakes assessments in an environment
                engineered for focus, authority, and professional clarity.
              </p>

              <div className="academic-card">
                ACADEMIC
              </div>
            </div>

            {/* RIGHT */}
            <div className="col-md-6">
              <div className="login-box">

                <h4>Welcome Back</h4>
                <p className="text-muted">
                  Please enter your credentials to proceed.
                </p>

                <label className="mt-2">Email / Phone</label>
                <input
                  className="form-control mb-3"
                  placeholder="e.g. user@gmail.com"
                />

                <div className="d-flex justify-content-between">
                  <label>Password</label>
                  <small className="link">Forgot Password</small>
                </div>

                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="********"
                />

                <div className="form-check mb-3">
                  <input type="checkbox" className="form-check-input" />
                  <label className="form-check-label">
                    Remember Me
                  </label>
                </div>

                <button className="login-btn">
                  Login →
                </button>

                <p className="text-center mt-3">
                  Don’t have an account?{" "}
                  <span
                    className="link"
                    onClick={() => navigate("/signup")}
                  >
                    Create Account
                  </span>
                </p>

                <div className="d-flex justify-content-between mt-4 small text-muted">
                  <span>Privacy Policy</span>
                  <span>Terms</span>
                  <span>Help</span>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          © 2024 AssessPro Inc. All rights reserved.
        </div>
      </div>
    </>
  );
}