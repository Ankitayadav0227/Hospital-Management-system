import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="custom-navbar">

      <div className="nav-container">

        {/* LOGO */}

        <Link className="nav-logo" to="/">
          <span className="logo-icon">🏥</span>
          <div>
            <h3>HealthCare+</h3>
            <small>Hospital Management</small>
          </div>
        </Link>

        {/* NAV LINKS */}

        <div className="nav-right">

          {!user && (
            <>
              <Link className="nav-link-custom" to="/login">
                Login
              </Link>

              <Link className="register-btn" to="/register">
                Register
              </Link>
            </>
          )}

          {user?.role === "patient" && (
            <>
              <Link
                className="nav-link-custom"
                to="/patient/find-doctors"
              >
                Find Doctors
              </Link>

              <Link
                className="nav-link-custom"
                to="/patient/appointments"
              >
                My Appointments
              </Link>
            </>
          )}

          {user?.role === "doctor" && (
            <Link
              className="nav-link-custom"
              to="/doctor/appointments"
            >
              My Appointments
            </Link>
          )}

          {user && (
            <>
              <div className="user-badge">
                👤 {user.name}
              </div>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>

    </nav>
  );
}