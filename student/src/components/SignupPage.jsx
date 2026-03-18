import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        body {
          font-family: 'Inter', sans-serif;
          background: #f3f4f6;
        }

        .navbar {
          padding: 15px 25px;
          display: flex;
          justify-content: space-between;
        }

        .logo {
          font-weight: 600;
          color: #1e3a8a;
          cursor: pointer;
        }

        .back {
          cursor: pointer;
        }

        .main-container {
          margin-top: 20px;
        }

        .card-main {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.1);
        }

        .left-panel {
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          color: white;
          padding: 40px;
          height: 100%;
        }

        .left-small {
          font-size: 12px;
          letter-spacing: 2px;
          opacity: 0.8;
        }

        .left-title {
          font-size: 34px;
          font-weight: 700;
          margin-top: 20px;
        }

        .left-desc {
          margin-top: 20px;
          font-size: 14px;
          opacity: 0.9;
        }

        .right-panel {
          background: white;
          padding: 40px;
        }

        .form-control {
          border-radius: 8px;
          height: 45px;
          font-size: 14px;
        }

        .form-label {
          font-size: 13px;
          color: #6b7280;
        }

        .register-btn {
          background: #2563eb;
          color: white;
          border: none;
          height: 45px;
          border-radius: 8px;
          width: 100%;
          transition: 0.3s;
        }

        .register-btn:hover {
          background: #1d4ed8;
          box-shadow: 0 0 10px #2563eb;
        }

        .bottom-text {
          font-size: 14px;
          text-align: center;
          margin-top: 20px;
        }

        .link {
          color: #2563eb;
          cursor: pointer;
          font-weight: 500;
        }

        .footer {
          font-size: 12px;
          color: #6b7280;
          margin-top: 20px;
          display: flex;
          justify-content: space-between;
        }

        @media(max-width:768px){
          .left-panel{
            display:none;
          }
        }
      `}</style>

      {/* Navbar */}
      <div className="navbar">
        <div className="logo" onClick={() => navigate("/")}>
          ☰ AssessPro
        </div>

        <div className="back" onClick={() => navigate("/login")}>
          ← Back
        </div>
      </div>

      <div className="container main-container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="row card-main">

              {/* LEFT SIDE */}
              <div className="col-md-5 left-panel">
                <div className="left-small">
                  THE ACADEMIC EDITORIAL
                </div>

                <div className="left-title">
                  Precision in every Assessment.
                </div>

                <div className="left-desc">
                  Join the next generation of academic integrity. Secure,
                  intuitive, and designed for high-stakes environments.
                </div>

                <div className="mt-4 d-flex align-items-center gap-2">
                  <img src="https://i.pravatar.cc/30?img=1" className="rounded-circle" />
                  <img src="https://i.pravatar.cc/30?img=2" className="rounded-circle" />
                  <img src="https://i.pravatar.cc/30?img=3" className="rounded-circle" />
                  <span style={{fontSize:"12px"}}>
                    Trusted by 500+ Institutions
                  </span>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="col-md-7 right-panel">

                <h4>Create Account</h4>
                <p className="text-muted" style={{fontSize:"14px"}}>
                  Begin your journey with AssessPro today.
                </p>

                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" placeholder="Johnathan Doe" />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input className="form-control" placeholder="j.doe@university.edu" />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input className="form-control" placeholder="+1 (555) 000-0000" />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" />
                  </div>
                </div>

                <button className="register-btn">
                  Register →
                </button>

                <div className="bottom-text">
                  Already have an account?{" "}
                  <span
                    className="link"
                    onClick={() => navigate("/login")}
                  >
                    Login
                  </span>
                </div>

                <div className="footer">
                  <span>© 2024 AssessPro Inc.</span>
                  <div>
                    <span className="me-3">Privacy Policy</span>
                    <span className="me-3">Terms</span>
                    <span>Help</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}