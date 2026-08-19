import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

import loginImage from "../images/login-doctor.png";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", form);

      login(data.token, data.user);

      if (data.user.role === "patient") {
        navigate("/patient/find-doctors");
      } else if (data.user.role === "doctor") {
        navigate("/doctor/appointments");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* ================= LEFT SIDE ================= */}

      <div className="login-visual">

        <img
          src={loginImage}
          alt="Healthcare professional"
        />

        <div className="visual-overlay"></div>

        <div className="visual-content">

          <div className="brand-badge">
            🏥
            <span>HealthCare+</span>
          </div>

          <h1>
            Your Health.
            <br />
            <span>Our Priority.</span>
          </h1>

          <p>
            Access your healthcare dashboard, manage
            appointments and stay connected with your doctors.
          </p>

          <div className="health-features">

            <div className="health-feature">
              <span>✓</span>
              <p>Easy Appointment Booking</p>
            </div>

            <div className="health-feature">
              <span>✓</span>
              <p>Trusted Healthcare Professionals</p>
            </div>

            <div className="health-feature">
              <span>✓</span>
              <p>Secure Health Management</p>
            </div>

          </div>

        </div>

      </div>


      {/* ================= RIGHT SIDE ================= */}

      <div className="login-form-section">

        <div className="login-box">

          <div className="mobile-logo">
            🏥 HealthCare+
          </div>

          <div className="login-header">

            <span className="welcome-text">
              WELCOME BACK
            </span>

            <h2>
              Sign in to your account
            </h2>

            <p>
              Enter your details to continue to your healthcare
              dashboard.
            </p>

          </div>


          {/* ERROR */}

          {error && (
            <div className="login-error">
              <span>⚠️</span>
              <p>{error}</p>
            </div>
          )}


          {/* FORM */}

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="login-input-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  ✉️
                </span>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="login-input-group">

              <div className="password-label">

                <label htmlFor="password">
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-btn"
                  onClick={() =>
                    alert("Please contact the hospital administrator to reset your password.")
                  }
                >
                  Forgot Password?
                </button>

              </div>

              <div className="input-wrapper">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>

              </div>

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="spinner"></span>
                  Logging in...
                </>
              ) : (
                <>
                  Sign In
                  <span>→</span>
                </>
              )}

            </button>

          </form>


          {/* REGISTER */}

          <div className="register-section">

            <span>
              Don't have an account?
            </span>

            <Link to="/register">
              Create an account
            </Link>

          </div>


          {/* SECURITY */}

          <div className="login-security">

            <span>🔒</span>

            <p>
              Your information is securely protected
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}