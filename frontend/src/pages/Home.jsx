import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Home.css";

import heroDoctor from "../images/hero-doctor.jpg";
import doctor1 from "../images/doctor-1.jpg";
import doctor2 from "../images/doctor-2.jpg";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (!search.trim()) {
      alert("Please enter a doctor or specialization.");
      return;
    }

    navigate(
      `/patient/find-doctors?search=${encodeURIComponent(search)}`
    );
  };

  return (
    <div className="home-page">

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-content">

          <div className="hero-text">

            <div className="hero-badge">
              <span>❤</span>
              Your Health, Our Priority
            </div>

            <h1>
              Better Care.
              <br />
              <span>Better Life.</span>
            </h1>

            <p className="hero-description">
              Find trusted doctors, book appointments and
              manage your healthcare journey — all in one
              simple and secure platform.
            </p>

            {/* SEARCH */}

            <div className="search-box">

              <span className="search-icon">
                🔎
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                placeholder="Search doctor or specialization..."
              />

              <button onClick={handleSearch}>
                Search
              </button>

            </div>

            {/* BUTTONS */}

            <div className="hero-buttons">

              {!user && (
                <>
                  <Link
                    to="/register"
                    className="primary-btn"
                  >
                    Get Started →
                  </Link>

                  <Link
                    to="/login"
                    className="secondary-btn"
                  >
                    Login
                  </Link>
                </>
              )}

              {user?.role === "patient" && (
                <Link
                  to="/patient/find-doctors"
                  className="primary-btn"
                >
                  Find a Doctor →
                </Link>
              )}

              {user?.role === "doctor" && (
                <Link
                  to="/doctor/appointments"
                  className="primary-btn"
                >
                  My Appointments →
                </Link>
              )}

            </div>

          </div>


          {/* HERO IMAGE */}

          <div className="hero-image-wrapper">

            <div className="hero-image-circle"></div>

            <img
              src={heroDoctor}
              alt="Healthcare Doctor"
              className="hero-doctor-image"
            />

            <div className="floating-card rating-card">

              <div className="floating-icon">
                ⭐
              </div>

              <div>
                <strong>4.9/5</strong>
                <small>Patient Rating</small>
              </div>

            </div>


            <div className="floating-card doctor-card">

              <div className="doctor-small-icon">
                👨‍⚕️
              </div>

              <div>
                <strong>500+</strong>
                <small>Expert Doctors</small>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= STATS ================= */}

      <section className="stats-section">

        <div className="stats-container">

          <div className="stat">
            <strong>500+</strong>
            <span>Expert Doctors</span>
          </div>

          <div className="stat">
            <strong>10K+</strong>
            <span>Happy Patients</span>
          </div>

          <div className="stat">
            <strong>20+</strong>
            <span>Specializations</span>
          </div>

          <div className="stat">
            <strong>24/7</strong>
            <span>Healthcare Support</span>
          </div>

        </div>

      </section>


      {/* ================= SERVICES ================= */}

      <section className="services">

        <div className="section-heading">

          <span>OUR SERVICES</span>

          <h2>
            Healthcare Made Simple
          </h2>

          <p>
            Everything you need to manage your healthcare
            in one convenient place.
          </p>

        </div>


        <div className="service-container">

          {/* SERVICE 1 */}

          <div className="service-card">

            <div className="service-image">
              <img
                src={heroDoctor}
                alt="Find Doctors"
              />
            </div>

            <div className="service-card-content">

              <div className="service-icon blue">
                👨‍⚕️
              </div>

              <h3>
                Find Doctors
              </h3>

              <p>
                Search for experienced doctors according
                to their specialization.
              </p>

              <Link to="/patient/find-doctors">
                Explore Doctors →
              </Link>

            </div>

          </div>


          {/* SERVICE 2 - GIRL IMAGE */}

          <div className="service-card">

            <div className="service-image">
              <img
                src={doctor1}
                alt="Book Appointment"
              />
            </div>

            <div className="service-card-content">

              <div className="service-icon green">
                📅
              </div>

              <h3>
                Book Appointment
              </h3>

              <p>
                Choose your preferred doctor and schedule
                an appointment easily.
              </p>

              <Link to="/patient/find-doctors">
                Book Appointment →
              </Link>

            </div>

          </div>


          {/* SERVICE 3 - NEW IMAGE */}

          <div className="service-card">

            <div className="service-image">
              <img
                src={doctor2}
                alt="Health Records"
              />
            </div>

            <div className="service-card-content">

              <div className="service-icon purple">
                📋
              </div>

              <h3>
                Health Records
              </h3>

              <p>
                Keep your healthcare information organized
                and easily accessible.
              </p>

              <Link to="/patient">
                View Records →
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FEATURED DOCTORS ================= */}

      <section className="doctors-section">

        <div className="section-heading">

          <span>OUR SPECIALISTS</span>

          <h2>
            Meet Our Expert Doctors
          </h2>

          <p>
            Experienced healthcare professionals dedicated
            to providing the best care.
          </p>

        </div>


        <div className="doctor-container">

          {/* DOCTOR 1 */}

          <div className="doctor-profile">

            <img
              src={doctor1}
              alt="Dr. Sarah Johnson"
            />

            <div className="doctor-info">

              <span className="specialization">
                Cardiologist
              </span>

              <h3>
                Dr. Sarah Johnson
              </h3>

              <p>
                12+ Years Experience
              </p>

              <div className="doctor-rating">
                ⭐ 4.8
              </div>

            </div>

          </div>


          {/* DOCTOR 2 - GIRL IMAGE */}

          <div className="doctor-profile">

            <img
              src={heroDoctor}
              alt="Dr. Emily Wilson"
            />

            <div className="doctor-info">

              <span className="specialization">
                Pediatrician
              </span>

              <h3>
                Dr. Emily Wilson
              </h3>

              <p>
                14+ Years Experience
              </p>

              <div className="doctor-rating">
                ⭐ 4.9
              </div>

            </div>

          </div>


          {/* DOCTOR 3 - NEW IMAGE */}

          <div className="doctor-profile">

            <img
              src={doctor2}
              alt="Dr. Michael Smith"
            />

            <div className="doctor-info">

              <span className="specialization">
                General Physician
              </span>

              <h3>
                Dr. Michael Smith
              </h3>

              <p>
                8+ Years Experience
              </p>

              <div className="doctor-rating">
                ⭐ 4.9
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= WHY CHOOSE US ================= */}

      <section className="why-section">

        <div className="why-content">

          <div className="why-title">

            <span>
              WHY CHOOSE US
            </span>

            <h2>
              Your Health,
              <br />
              <span>Our Responsibility</span>
            </h2>

            <p>
              We make healthcare management simple,
              convenient and accessible.
            </p>

            <Link
              to={
                user
                  ? "/patient/find-doctors"
                  : "/register"
              }
              className="primary-btn"
            >
              Get Started →
            </Link>

          </div>


          <div className="why-grid">

            <div className="why-card">

              <div className="why-icon">
                🔒
              </div>

              <h3>
                Secure
              </h3>

              <p>
                Your healthcare information is protected.
              </p>

            </div>


            <div className="why-card">

              <div className="why-icon">
                ⚡
              </div>

              <h3>
                Fast
              </h3>

              <p>
                Quickly find doctors and book appointments.
              </p>

            </div>


            <div className="why-card">

              <div className="why-icon">
                💙
              </div>

              <h3>
                Trusted
              </h3>

              <p>
                Designed to make healthcare easier.
              </p>

            </div>


            <div className="why-card">

              <div className="why-icon">
                🕐
              </div>

              <h3>
                Convenient
              </h3>

              <p>
                Manage your healthcare anytime.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= LOGGED USER ================= */}

      {user && (

        <section className="welcome-section">

          <div className="welcome-box">

            <div>

              <span className="welcome-label">
                WELCOME BACK
              </span>

              <h2>
                Hello,{" "}
                {user.name ||
                  user.username ||
                  "User"}{" "}
                👋
              </h2>

              <p>
                Continue managing your healthcare journey.
              </p>

            </div>


            <div>

              {user.role === "patient" && (
                <Link
                  to="/patient/find-doctors"
                  className="primary-btn"
                >
                  Find a Doctor →
                </Link>
              )}

              {user.role === "doctor" && (
                <Link
                  to="/doctor/appointments"
                  className="primary-btn"
                >
                  View Appointments →
                </Link>
              )}

            </div>

          </div>

        </section>

      )}


      {/* ================= CONTACT ================= */}

      <section className="contact-section">

        <div className="contact-content">

          <span>
            NEED HELP?
          </span>

          <h2>
            We're Here For You
          </h2>

          <p>
            Have questions about our hospital management
            services? Get in touch with us.
          </p>


          <div className="contact-details">

            <div className="contact-item">

              <span className="contact-icon">
                📞
              </span>

              <div>
                <small>
                  Call Us
                </small>

                <strong>
                  +91 91563 42367
                </strong>
              </div>

            </div>


            <div className="contact-item">

              <span className="contact-icon">
                🏥
              </span>

              <div>
                <small>
                  Healthcare Support
                </small>

                <strong>
                  Available 24/7
                </strong>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}