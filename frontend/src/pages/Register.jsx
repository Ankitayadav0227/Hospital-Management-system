import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "patient",
    specialization: "",
    qualification: "",
    experienceYears: "",
    fee: "",
    about: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoleChange = (e) => {
    const role = e.target.value;

    setForm((prev) => ({
      ...prev,
      role,
      specialization: "",
      qualification: "",
      experienceYears: "",
      fee: "",
      about: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Weak Password",
        text: "Password must contain at least 6 characters.",
        confirmButtonColor: "#0d6efd",
      });
      return;
    }

    if (form.phone && !/^[0-9]{10}$/.test(form.phone)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Phone Number",
        text: "Please enter a valid 10-digit phone number.",
        confirmButtonColor: "#0d6efd",
      });
      return;
    }

    if (
      form.role === "doctor" &&
      (!form.specialization || !form.qualification)
    ) {
      Swal.fire({
        icon: "warning",
        title: "Missing Doctor Details",
        text: "Please enter your specialization and qualification.",
        confirmButtonColor: "#0d6efd",
      });
      return;
    }

    setLoading(true);

    try {
      const { data } = await api.post("/auth/register", form);

      login(data.token, data.user);

      await Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: `Welcome, ${data.user.name}! Your account has been created successfully.`,
        confirmButtonText: "Continue",
        confirmButtonColor: "#0d6efd",
        timer: 2500,
        timerProgressBar: true,
      });

      if (data.user.role === "patient") {
        navigate("/patient/find-doctors");
      } else {
        navigate("/doctor/appointments");
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text:
          err.response?.data?.message ||
          "Something went wrong. Please try again.",
        confirmButtonColor: "#dc3545",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-xl-9 col-lg-10">
            <div className="register-card shadow-lg">

              {/* LEFT SIDE */}
              <div className="register-info">
                <div className="brand-icon">
                  <i className="bi bi-heart-pulse-fill"></i>
                </div>

                <h1>Medicare</h1>

                <h2>
                  Your Health,
                  <br />
                  Our Priority.
                </h2>

                <p>
                  Join our healthcare platform and connect with trusted
                  doctors for convenient and reliable healthcare services.
                </p>

                <div className="feature">
                  <i className="bi bi-shield-check"></i>
                  <div>
                    <strong>Secure & Private</strong>
                    <small>Your information is protected.</small>
                  </div>
                </div>

                <div className="feature">
                  <i className="bi bi-calendar-check"></i>
                  <div>
                    <strong>Easy Appointments</strong>
                    <small>Book appointments easily.</small>
                  </div>
                </div>

                <div className="feature">
                  <i className="bi bi-person-check"></i>
                  <div>
                    <strong>Trusted Doctors</strong>
                    <small>Connect with qualified doctors.</small>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="register-form">

                <div className="form-header">
                  <h3>Create Your Account</h3>
                  <p>
                    Please fill in your details to get started.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>

                  {/* ROLE */}
                  <div className="mb-4">
                    <label className="form-label">
                      I want to register as
                    </label>

                    <div className="role-selection">

                      <label
                        className={`role-option ${
                          form.role === "patient" ? "active" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value="patient"
                          checked={form.role === "patient"}
                          onChange={handleRoleChange}
                        />

                        <i className="bi bi-person-heart"></i>

                        <div>
                          <strong>Patient</strong>
                          <small>Find & book doctors</small>
                        </div>
                      </label>

                      <label
                        className={`role-option ${
                          form.role === "doctor" ? "active" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value="doctor"
                          checked={form.role === "doctor"}
                          onChange={handleRoleChange}
                        />

                        <i className="bi bi-person-badge"></i>

                        <div>
                          <strong>Doctor</strong>
                          <small>Manage your patients</small>
                        </div>
                      </label>

                    </div>
                  </div>

                  {/* PERSONAL DETAILS */}
                  <div className="section-title">
                    <span>
                      <i className="bi bi-person"></i>
                    </span>
                    Personal Information
                  </div>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Full Name
                      </label>

                      <div className="input-group-custom">
                        <i className="bi bi-person"></i>

                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Phone Number
                      </label>

                      <div className="input-group-custom">
                        <i className="bi bi-telephone"></i>

                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="10-digit phone number"
                          maxLength="10"
                        />
                      </div>
                    </div>

                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Email Address
                    </label>

                    <div className="input-group-custom">
                      <i className="bi bi-envelope"></i>

                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label">
                      Password
                    </label>

                    <div className="input-group-custom">
                      <i className="bi bi-lock"></i>

                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Create a password"
                        minLength="6"
                        required
                      />

                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                      >
                        <i
                          className={
                            showPassword
                              ? "bi bi-eye-slash"
                              : "bi bi-eye"
                          }
                        ></i>
                      </button>
                    </div>

                    <small className="password-help">
                      Password must contain at least 6 characters.
                    </small>
                  </div>

                  {/* DOCTOR DETAILS */}
                  {form.role === "doctor" && (
                    <div className="doctor-section">

                      <div className="section-title">
                        <span>
                          <i className="bi bi-heart-pulse"></i>
                        </span>
                        Professional Information
                      </div>

                      <div className="mb-3">
                        <label className="form-label">
                          Specialization
                        </label>

                        <div className="input-group-custom">
                          <i className="bi bi-hospital"></i>

                          <input
                            type="text"
                            name="specialization"
                            value={form.specialization}
                            onChange={handleChange}
                            placeholder="e.g. Cardiology"
                            required
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">
                          Qualification
                        </label>

                        <div className="input-group-custom">
                          <i className="bi bi-mortarboard"></i>

                          <input
                            type="text"
                            name="qualification"
                            value={form.qualification}
                            onChange={handleChange}
                            placeholder="e.g. MBBS, MD"
                            required
                          />
                        </div>
                      </div>

                      <div className="row">

                        <div className="col-md-6 mb-3">
                          <label className="form-label">
                            Experience
                          </label>

                          <div className="input-group-custom">
                            <i className="bi bi-award"></i>

                            <input
                              type="number"
                              name="experienceYears"
                              value={form.experienceYears}
                              onChange={handleChange}
                              placeholder="Years"
                              min="0"
                            />
                          </div>
                        </div>

                        <div className="col-md-6 mb-3">
                          <label className="form-label">
                            Consultation Fee
                          </label>

                          <div className="input-group-custom">
                            <i className="bi bi-currency-rupee"></i>

                            <input
                              type="number"
                              name="fee"
                              value={form.fee}
                              onChange={handleChange}
                              placeholder="Fee"
                              min="0"
                            />
                          </div>
                        </div>

                      </div>

                      <div className="mb-4">
                        <label className="form-label">
                          About You
                        </label>

                        <textarea
                          className="form-control professional-textarea"
                          name="about"
                          value={form.about}
                          onChange={handleChange}
                          placeholder="Tell patients a little about yourself..."
                          rows="3"
                        />
                      </div>

                    </div>
                  )}

                  {/* TERMS */}
                  <div className="terms-check">
                    <input
                      type="checkbox"
                      id="terms"
                      required
                    />

                    <label htmlFor="terms">
                      I agree to the Terms & Conditions and Privacy Policy.
                    </label>
                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    className="register-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                        ></span>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        Create Account
                        <i className="bi bi-arrow-right ms-2"></i>
                      </>
                    )}
                  </button>

                </form>

                <div className="login-link">
                  Already have an account?
                  <Link to="/login"> Sign in</Link>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}