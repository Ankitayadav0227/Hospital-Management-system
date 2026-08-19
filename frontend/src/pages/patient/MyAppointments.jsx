import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./MyAppointments.css";

const statusConfig = {
  pending: {
    label: "Pending",
    className: "status-pending",
    icon: "bi-hourglass-split",
  },
  confirmed: {
    label: "Confirmed",
    className: "status-confirmed",
    icon: "bi-check-circle-fill",
  },
  completed: {
    label: "Completed",
    className: "status-completed",
    icon: "bi-check2-all",
  },
  cancelled: {
    label: "Cancelled",
    className: "status-cancelled",
    icon: "bi-x-circle-fill",
  },
};

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const load = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/appointments/mine");
      setAppointments(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load appointments"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    setCancellingId(id);

    try {
      await api.patch(`/appointments/${id}/cancel`);
      await load();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to cancel appointment"
      );
    } finally {
      setCancellingId(null);
    }
  };

  const getInitial = (name) => {
    if (!name) return "D";
    return name.charAt(0).toUpperCase();
  };

  const pendingCount = appointments.filter(
    (a) => a.status === "pending"
  ).length;

  const confirmedCount = appointments.filter(
    (a) => a.status === "confirmed"
  ).length;

  const completedCount = appointments.filter(
    (a) => a.status === "completed"
  ).length;

  return (
    <div className="my-appointments-page">
      <div className="container">

        {/* PAGE HEADER */}
        <div className="appointments-header">

          <div>
            <h2 className="appointments-title">
              <i className="bi bi-calendar2-week"></i>
              My Appointments
            </h2>

            <p className="appointments-subtitle">
              View and manage all your doctor appointments
            </p>
          </div>

          <button
            className="refresh-appointments-btn"
            onClick={load}
          >
            <i className="bi bi-arrow-clockwise"></i>
            Refresh
          </button>

        </div>

        {/* STATISTICS */}
        <div className="row g-3 mb-4">

          <div className="col-6 col-lg-3">
            <div className="appointment-stat-card">

              <div className="appointment-stat-icon total-stat">
                <i className="bi bi-calendar-check"></i>
              </div>

              <div className="appointment-stat-number">
                {appointments.length}
              </div>

              <div className="appointment-stat-label">
                Total
              </div>

            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="appointment-stat-card">

              <div className="appointment-stat-icon pending-stat">
                <i className="bi bi-hourglass-split"></i>
              </div>

              <div className="appointment-stat-number">
                {pendingCount}
              </div>

              <div className="appointment-stat-label">
                Pending
              </div>

            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="appointment-stat-card">

              <div className="appointment-stat-icon confirmed-stat">
                <i className="bi bi-check-circle"></i>
              </div>

              <div className="appointment-stat-number">
                {confirmedCount}
              </div>

              <div className="appointment-stat-label">
                Confirmed
              </div>

            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="appointment-stat-card">

              <div className="appointment-stat-icon completed-stat">
                <i className="bi bi-check2-all"></i>
              </div>

              <div className="appointment-stat-number">
                {completedCount}
              </div>

              <div className="appointment-stat-label">
                Completed
              </div>

            </div>
          </div>

        </div>

        {/* ERROR */}
        {error && (
          <div className="appointment-alert">
            <i className="bi bi-exclamation-circle-fill"></i>
            <span>{error}</span>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="appointments-loading">

            <div
              className="spinner-border text-primary"
              role="status"
            ></div>

            <h6>Loading your appointments...</h6>

            <p>
              Please wait while we fetch your appointments.
            </p>

          </div>
        )}

        {/* EMPTY */}
        {!loading && appointments.length === 0 && (
          <div className="no-appointments">

            <div className="no-appointments-icon">
              <i className="bi bi-calendar-x"></i>
            </div>

            <h5>No appointments yet</h5>

            <p>
              You haven't booked any appointments yet.
            </p>

          </div>
        )}

        {/* APPOINTMENT LIST */}
        {!loading && appointments.length > 0 && (
          <div className="appointments-list">

            {appointments.map((a) => {

              const status =
                statusConfig[a.status] ||
                statusConfig.pending;

              return (
                <div
                  className="my-appointment-card"
                  key={a._id}
                >

                  {/* TOP SECTION */}
                  <div className="my-appointment-top">

                    <div className="doctor-section">

                      <div className="doctor-avatar">
                        {getInitial(
                          a.doctor?.user?.name
                        )}
                      </div>

                      <div className="doctor-details">

                        <h5>
                          Dr.{" "}
                          {a.doctor?.user?.name ||
                            "Doctor"}
                        </h5>

                        <span className="specialization">
                          <i className="bi bi-award"></i>

                          {a.doctor?.specialization ||
                            "General Physician"}
                        </span>

                      </div>

                    </div>

                    <span
                      className={`appointment-status ${status.className}`}
                    >
                      <i
                        className={`bi ${status.icon}`}
                      ></i>

                      {status.label}
                    </span>

                  </div>

                  {/* INFORMATION */}
                  <div className="appointment-details-grid">

                    <div className="appointment-detail">

                      <div className="detail-icon">
                        <i className="bi bi-calendar3"></i>
                      </div>

                      <div>
                        <small>Date</small>
                        <strong>{a.date}</strong>
                      </div>

                    </div>

                    <div className="appointment-detail">

                      <div className="detail-icon">
                        <i className="bi bi-clock"></i>
                      </div>

                      <div>
                        <small>Time</small>
                        <strong>{a.timeSlot}</strong>
                      </div>

                    </div>

                    <div className="appointment-detail">

                      <div className="detail-icon">
                        <i className="bi bi-person-badge"></i>
                      </div>

                      <div>
                        <small>Specialization</small>
                        <strong>
                          {a.doctor?.specialization ||
                            "General"}
                        </strong>
                      </div>

                    </div>

                  </div>

                  {/* REASON */}
                  {a.reason && (
                    <div className="visit-reason">

                      <div className="reason-heading">
                        <i className="bi bi-chat-left-text"></i>
                        Reason for Visit
                      </div>

                      <p>{a.reason}</p>

                    </div>
                  )}

                  {/* PRESCRIPTION */}
                  {a.prescription?.notes && (
                    <div className="prescription-box">

                      <div className="prescription-heading">
                        <i className="bi bi-prescription2"></i>
                        Prescription
                      </div>

                      <div className="prescription-notes">
                        <strong>Doctor's Notes</strong>

                        <p>
                          {a.prescription.notes}
                        </p>
                      </div>

                      {a.prescription.medicines?.length >
                        0 && (
                        <div className="medicines-area">

                          <strong>
                            Medicines
                          </strong>

                          <div className="medicine-list">

                            {a.prescription.medicines.map(
                              (medicine, index) => (
                                <span
                                  className="medicine-pill"
                                  key={index}
                                >
                                  <i className="bi bi-capsule"></i>
                                  {medicine}
                                </span>
                              )
                            )}

                          </div>

                        </div>
                      )}

                    </div>
                  )}

                  {/* FOOTER */}
                  {(a.status === "pending" ||
                    a.status === "confirmed") && (
                    <div className="appointment-footer">

                      <div className="appointment-note">
                        <i className="bi bi-info-circle"></i>

                        {a.status === "pending"
                          ? "Waiting for doctor confirmation"
                          : "Your appointment is confirmed"}
                      </div>

                      <button
                        className="cancel-appointment-btn"
                        onClick={() =>
                          handleCancel(a._id)
                        }
                        disabled={
                          cancellingId === a._id
                        }
                      >
                        {cancellingId === a._id ? (
                          <>
                            <span
                              className="spinner-border spinner-border-sm"
                              role="status"
                            ></span>

                            Cancelling...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-x-circle"></i>
                            Cancel Appointment
                          </>
                        )}
                      </button>

                    </div>
                  )}

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
}