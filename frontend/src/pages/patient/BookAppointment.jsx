import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./BookAppointment.css";

export default function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [form, setForm] = useState({
    date: "",
    timeSlot: "",
    reason: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [doctorLoading, setDoctorLoading] = useState(true);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const { data } = await api.get(`/doctors/${doctorId}`);
        setDoctor(data);
      } catch (err) {
        setError("Doctor not found");
      } finally {
        setDoctorLoading(false);
      }
    };

    fetchDoctor();
  }, [doctorId]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const selectTimeSlot = (slot) => {
    setForm({
      ...form,
      timeSlot: slot,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await api.post("/appointments", {
        doctorId,
        ...form,
      });

      setSuccess("Appointment booked successfully!");

      setTimeout(() => {
        navigate("/patient/appointments");
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to book appointment"
      );
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="booking-page">
      <div className="container">

        {/* PAGE HEADER */}
        <div className="booking-heading">
          <button
            className="back-btn"
            onClick={() => navigate(-1)}
          >
            <i className="bi bi-arrow-left"></i>
            Back
          </button>

          <div>
            <h2>
              Book an Appointment
            </h2>

            <p>
              Schedule a consultation with your doctor
            </p>
          </div>
        </div>

        <div className="row g-4">

          {/* LEFT - DOCTOR CARD */}
          <div className="col-lg-5">

            {doctorLoading ? (
              <div className="doctor-loading">
                <div className="spinner-border text-primary"></div>
                <p>Loading doctor information...</p>
              </div>
            ) : doctor ? (
              <div className="doctor-card">

                <div className="doctor-cover"></div>

                <div className="doctor-profile">

                  <div className="doctor-avatar">
                    {doctor.user?.name
                      ?.charAt(0)
                      ?.toUpperCase() || "D"}
                  </div>

                  <div className="doctor-name">
                    Dr. {doctor.user?.name}
                  </div>

                  <div className="doctor-specialization">
                    <i className="bi bi-award"></i>
                    {doctor.specialization}
                  </div>

                </div>

                <div className="doctor-details">

                  <div className="doctor-detail-item">
                    <div className="detail-icon">
                      <i className="bi bi-person-badge"></i>
                    </div>

                    <div>
                      <small>Specialization</small>
                      <strong>
                        {doctor.specialization || "General Physician"}
                      </strong>
                    </div>
                  </div>

                  <div className="doctor-detail-item">
                    <div className="detail-icon">
                      <i className="bi bi-clock"></i>
                    </div>

                    <div>
                      <small>Consultation</small>
                      <strong>
                        Appointment Based
                      </strong>
                    </div>
                  </div>

                  <div className="doctor-detail-item">
                    <div className="detail-icon">
                      <i className="bi bi-shield-check"></i>
                    </div>

                    <div>
                      <small>Status</small>
                      <strong className="available-text">
                        Available for Booking
                      </strong>
                    </div>
                  </div>

                </div>

                {/* AVAILABLE SLOTS */}
                {doctor.availableTimeSlots?.length > 0 && (
                  <div className="available-slots">

                    <div className="section-title">
                      <i className="bi bi-calendar-check"></i>
                      Available Time Slots
                    </div>

                    <div className="slots-list">
                      {doctor.availableTimeSlots.map(
                        (slot, index) => (
                          <button
                            type="button"
                            key={index}
                            className={`slot-btn ${
                              form.timeSlot === slot
                                ? "selected-slot"
                                : ""
                            }`}
                            onClick={() =>
                              selectTimeSlot(slot)
                            }
                          >
                            <i className="bi bi-clock"></i>
                            {slot}
                          </button>
                        )
                      )}
                    </div>

                  </div>
                )}

              </div>
            ) : null}

          </div>

          {/* RIGHT - BOOKING FORM */}
          <div className="col-lg-7">

            <div className="booking-card">

              <div className="form-header">
                <div className="form-header-icon">
                  <i className="bi bi-calendar-plus"></i>
                </div>

                <div>
                  <h4>Appointment Details</h4>
                  <p>
                    Choose your preferred date and time
                  </p>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="booking-alert error-alert">
                  <i className="bi bi-exclamation-circle-fill"></i>
                  <span>{error}</span>
                </div>
              )}

              {/* SUCCESS */}
              {success && (
                <div className="booking-alert success-alert">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>{success}</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>

                {/* DATE */}
                <div className="form-group">

                  <label>
                    <i className="bi bi-calendar3"></i>
                    Appointment Date
                  </label>

                  <input
                    type="date"
                    className="booking-input"
                    name="date"
                    min={today}
                    value={form.date}
                    onChange={handleChange}
                    required
                  />

                  <small>
                    Select a date from today onwards.
                  </small>

                </div>

                {/* TIME */}
                <div className="form-group">

                  <label>
                    <i className="bi bi-clock"></i>
                    Appointment Time
                  </label>

                  <input
                    type="time"
                    className="booking-input"
                    name="timeSlot"
                    value={form.timeSlot}
                    onChange={handleChange}
                    required
                  />

                  <small>
                    Choose your preferred consultation time.
                  </small>

                </div>

                {/* REASON */}
                <div className="form-group">

                  <label>
                    <i className="bi bi-chat-left-text"></i>
                    Reason for Visit
                    <span className="optional">
                      Optional
                    </span>
                  </label>

                  <textarea
                    className="booking-input"
                    name="reason"
                    rows="4"
                    value={form.reason}
                    onChange={handleChange}
                    placeholder="Briefly describe your symptoms or reason for consultation..."
                  />

                  <small>
                    This helps the doctor understand your concern.
                  </small>

                </div>

                {/* SUMMARY */}
                <div className="booking-summary">

                  <div className="summary-title">
                    <i className="bi bi-info-circle"></i>
                    Appointment Summary
                  </div>

                  <div className="summary-row">
                    <span>Doctor</span>
                    <strong>
                      {doctor
                        ? `Dr. ${doctor.user?.name}`
                        : "-"}
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>Specialization</span>
                    <strong>
                      {doctor?.specialization || "-"}
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>Date</span>
                    <strong>
                      {form.date || "Not selected"}
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>Time</span>
                    <strong>
                      {form.timeSlot || "Not selected"}
                    </strong>
                  </div>

                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="confirm-booking-btn"
                  disabled={loading || !doctor}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                      ></span>
                      Booking Appointment...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-calendar-check"></i>
                      Confirm Appointment
                    </>
                  )}
                </button>

                <div className="secure-text">
                  <i className="bi bi-shield-check"></i>
                  Your appointment information is secure
                </div>

              </form>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}