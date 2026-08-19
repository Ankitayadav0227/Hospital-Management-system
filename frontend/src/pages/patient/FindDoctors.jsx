import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./FindDoctors.css";

export default function FindDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    name: "",
    specialization: "",
  });

  const navigate = useNavigate();

  const fetchDoctors = async (params = {}) => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/doctors", { params });
      setDoctors(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load doctors"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors(filters);
  };

  const handleClear = () => {
    const emptyFilters = {
      name: "",
      specialization: "",
    };

    setFilters(emptyFilters);
    fetchDoctors();
  };

  const getDoctorInitial = (name) => {
    if (!name) return "D";
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className="find-doctors-page">
      <div className="container">

        {/* PAGE HEADER */}
        <div className="doctors-header">

          <div>
            <h2 className="doctors-title">
              <i className="bi bi-person-plus-fill"></i>
              Find a Doctor
            </h2>

            <p className="doctors-subtitle">
              Find the right doctor and book your appointment
            </p>
          </div>

          <div className="doctor-count">
            <i className="bi bi-people-fill"></i>
            {doctors.length} Doctors
          </div>

        </div>

        {/* SEARCH BOX */}
        <div className="search-card">

          <div className="search-heading">
            <div className="search-icon">
              <i className="bi bi-search"></i>
            </div>

            <div>
              <h5>Search Doctors</h5>
              <p>
                Search by doctor name or specialization
              </p>
            </div>
          </div>

          <form onSubmit={handleSearch}>

            <div className="row g-3">

              {/* NAME */}
              <div className="col-md-5">

                <label className="search-label">
                  <i className="bi bi-person"></i>
                  Doctor Name
                </label>

                <div className="input-wrapper">
                  <i className="bi bi-search"></i>

                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search doctor name"
                    value={filters.name}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

              </div>

              {/* SPECIALIZATION */}
              <div className="col-md-5">

                <label className="search-label">
                  <i className="bi bi-award"></i>
                  Specialization
                </label>

                <div className="input-wrapper">
                  <i className="bi bi-heart-pulse"></i>

                  <input
                    type="text"
                    className="search-input"
                    placeholder="e.g. Cardiology"
                    value={filters.specialization}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        specialization: e.target.value,
                      })
                    }
                  />
                </div>

              </div>

              {/* BUTTONS */}
              <div className="col-md-2 search-buttons">

                <button
                  type="submit"
                  className="search-btn"
                >
                  <i className="bi bi-search"></i>
                  Search
                </button>

                {(filters.name || filters.specialization) && (
                  <button
                    type="button"
                    className="clear-btn"
                    onClick={handleClear}
                  >
                    Clear
                  </button>
                )}

              </div>

            </div>

          </form>
        </div>

        {/* ERROR */}
        {error && (
          <div className="doctors-alert">
            <i className="bi bi-exclamation-circle-fill"></i>
            <span>{error}</span>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="doctors-loading">

            <div
              className="spinner-border text-primary"
              role="status"
            ></div>

            <h6>Finding doctors...</h6>

            <p>
              Please wait while we load available doctors.
            </p>

          </div>
        )}

        {/* EMPTY */}
        {!loading && doctors.length === 0 && (
          <div className="no-doctors">

            <div className="no-doctors-icon">
              <i className="bi bi-person-x"></i>
            </div>

            <h5>No doctors found</h5>

            <p>
              Try searching with a different name or
              specialization.
            </p>

            <button
              className="browse-btn"
              onClick={handleClear}
            >
              <i className="bi bi-arrow-clockwise"></i>
              View All Doctors
            </button>

          </div>
        )}

        {/* DOCTOR CARDS */}
        {!loading && doctors.length > 0 && (
          <div className="row g-4">

            {doctors.map((doc) => (
              <div
                className="col-md-6 col-xl-4"
                key={doc._id}
              >

                <div className="doctor-card">

                  {/* CARD TOP */}
                  <div className="doctor-card-top">

                    <div className="doctor-avatar">
                      {getDoctorInitial(doc.user?.name)}
                    </div>

                    <div className="doctor-basic">

                      <h5>
                        Dr. {doc.user?.name || "Doctor"}
                      </h5>

                      <span className="specialization-badge">
                        <i className="bi bi-award"></i>
                        {doc.specialization ||
                          "General Physician"}
                      </span>

                    </div>

                  </div>

                  {/* DOCTOR DETAILS */}
                  <div className="doctor-card-details">

                    {doc.qualification && (
                      <div className="doctor-info">

                        <div className="doctor-info-icon">
                          <i className="bi bi-mortarboard"></i>
                        </div>

                        <div>
                          <small>Qualification</small>
                          <strong>
                            {doc.qualification}
                          </strong>
                        </div>

                      </div>
                    )}

                    <div className="doctor-info">

                      <div className="doctor-info-icon">
                        <i className="bi bi-briefcase"></i>
                      </div>

                      <div>
                        <small>Experience</small>
                        <strong>
                          {doc.experienceYears || 0} Years
                        </strong>
                      </div>

                    </div>

                    <div className="doctor-info">

                      <div className="doctor-info-icon">
                        <i className="bi bi-cash-coin"></i>
                      </div>

                      <div>
                        <small>Consultation Fee</small>
                        <strong className="fee">
                          ₹{doc.fee || 0}
                        </strong>
                      </div>

                    </div>

                  </div>

                  {/* BOOK BUTTON */}
                  <div className="doctor-card-footer">

                    <button
                      className="book-doctor-btn"
                      onClick={() =>
                        navigate(
                          `/patient/book/${doc._id}`
                        )
                      }
                    >
                      <span>
                        Book Appointment
                      </span>

                      <i className="bi bi-arrow-right"></i>
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}