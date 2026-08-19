import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./DoctorAppointments.css";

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

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [prescForm, setPrescForm] = useState({});

  const load = async () => {
    setLoading(true);

    try {
      const { data } = await api.get("/appointments/doctor");
      setAppointments(data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load appointments"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/appointments/${id}/status`, { status });
      load();
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to update appointment"
      );
    }
  };

  const submitPrescription = async (id) => {
    const entry = prescForm[id] || {};

    try {
      await api.patch(`/appointments/${id}/prescription`, {
        notes: entry.notes || "",
        medicines: (entry.medicines || "")
          .split(",")
          .map((m) => m.trim())
          .filter(Boolean),
      });

      setPrescForm({
        ...prescForm,
        [id]: {
          notes: "",
          medicines: "",
        },
      });

      load();
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to add prescription"
      );
    }
  };

  const getInitial = (name) => {
    if (!name) return "P";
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
    <div className="appointments-page">
      <div className="container">

        {/* PAGE HEADER */}
        <div className="page-header">
          <div>
            <h2 className="page-title">
              <i className="bi bi-calendar2-week"></i>
              Appointments
            </h2>

            <p className="page-subtitle">
              Manage your patient appointments and prescriptions
            </p>
          </div>

          <button className="refresh-btn" onClick={load}>
            <i className="bi bi-arrow-clockwise"></i>
            Refresh
          </button>
        </div>

        {/* STATISTICS */}
        <div className="row g-3 mb-4">

          <div className="col-6 col-lg-3">
            <div className="stat-card">
              <div className="stat-icon total-icon">
                <i className="bi bi-calendar-check"></i>
              </div>

              <div className="stat-number">
                {appointments.length}
              </div>

              <div className="stat-label">
                Total Appointments
              </div>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="stat-card">
              <div className="stat-icon pending-icon">
                <i className="bi bi-hourglass-split"></i>
              </div>

              <div className="stat-number">
                {pendingCount}
              </div>

              <div className="stat-label">
                Pending
              </div>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="stat-card">
              <div className="stat-icon confirmed-icon">
                <i className="bi bi-check-circle"></i>
              </div>

              <div className="stat-number">
                {confirmedCount}
              </div>

              <div className="stat-label">
                Confirmed
              </div>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="stat-card">
              <div className="stat-icon completed-icon">
                <i className="bi bi-check2-all"></i>
              </div>

              <div className="stat-number">
                {completedCount}
              </div>

              <div className="stat-label">
                Completed
              </div>
            </div>
          </div>

        </div>

        {/* ERROR */}
        {error && (
          <div className="alert alert-danger custom-alert">
            <i className="bi bi-exclamation-triangle"></i>
            {error}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="loading-box">
            <div
              className="spinner-border text-primary"
              role="status"
            ></div>

            <p>Loading appointments...</p>
          </div>
        )}

        {/* EMPTY */}
        {!loading && appointments.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <i className="bi bi-calendar-x"></i>
            </div>

            <h5>No appointments yet</h5>

            <p>
              Patient appointments will appear here once they are booked.
            </p>
          </div>
        )}

        {/* APPOINTMENTS */}
        {!loading &&
          appointments.map((a) => {
            const status =
              statusConfig[a.status] || statusConfig.pending;

            return (
              <div className="appointment-card" key={a._id}>

                {/* PATIENT HEADER */}
                <div className="appointment-header">

                  <div className="patient-section">

                    <div className="patient-avatar">
                      {getInitial(a.patient?.name)}
                    </div>

                    <div className="patient-details">
                      <h5>
                        {a.patient?.name || "Unknown Patient"}
                      </h5>

                      <p>
                        <i className="bi bi-envelope"></i>
                        {a.patient?.email || "No email"}
                      </p>
                    </div>

                  </div>

                  <span
                    className={`status-badge ${status.className}`}
                  >
                    <i className={`bi ${status.icon}`}></i>
                    {status.label}
                  </span>

                </div>

                {/* APPOINTMENT INFO */}
                <div className="appointment-info">

                  <div className="info-item">
                    <i className="bi bi-calendar3"></i>
                    <span>{a.date}</span>
                  </div>

                  <div className="info-item">
                    <i className="bi bi-clock"></i>
                    <span>{a.timeSlot}</span>
                  </div>

                  <div className="info-item">
                    <i className="bi bi-person-check"></i>
                    <span>Patient Consultation</span>
                  </div>

                </div>

                {/* REASON */}
                {a.reason && (
                  <div className="reason-box">
                    <strong>
                      <i className="bi bi-chat-left-text"></i>
                      Reason:
                    </strong>

                    <span>{a.reason}</span>
                  </div>
                )}

                {/* ACTION BUTTONS */}
                {(a.status === "pending" ||
                  a.status === "confirmed") && (
                  <div className="action-area">

                    {a.status === "pending" && (
                      <button
                        className="action-btn confirm-btn"
                        onClick={() =>
                          updateStatus(a._id, "confirmed")
                        }
                      >
                        <i className="bi bi-check-circle"></i>
                        Confirm
                      </button>
                    )}

                    <button
                      className="action-btn complete-btn"
                      onClick={() =>
                        updateStatus(a._id, "completed")
                      }
                    >
                      <i className="bi bi-check2-all"></i>
                      Mark Completed
                    </button>

                    <button
                      className="action-btn cancel-btn"
                      onClick={() =>
                        updateStatus(a._id, "cancelled")
                      }
                    >
                      <i className="bi bi-x-circle"></i>
                      Cancel
                    </button>

                  </div>
                )}

                {/* PRESCRIPTION */}
                {a.status !== "cancelled" && (
                  <div className="prescription-section">

                    <div className="prescription-header">
                      <div>
                        <i className="bi bi-prescription2"></i>
                        <span>Prescription</span>
                      </div>
                    </div>

                    {a.prescription?.notes ? (
                      <div className="prescription-display">

                        <div className="notes-section">
                          <label>Doctor's Notes</label>

                          <p>
                            {a.prescription.notes}
                          </p>
                        </div>

                        {a.prescription.medicines?.length > 0 && (
                          <div className="medicine-section">

                            <label>Medicines</label>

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
                    ) : (
                      <div className="prescription-form">

                        <textarea
                          className="form-control"
                          rows="3"
                          placeholder="Write diagnosis, notes or instructions..."
                          value={
                            prescForm[a._id]?.notes || ""
                          }
                          onChange={(e) =>
                            setPrescForm({
                              ...prescForm,
                              [a._id]: {
                                ...prescForm[a._id],
                                notes: e.target.value,
                              },
                            })
                          }
                        />

                        <input
                          className="form-control"
                          placeholder="Medicines (comma-separated)"
                          value={
                            prescForm[a._id]?.medicines || ""
                          }
                          onChange={(e) =>
                            setPrescForm({
                              ...prescForm,
                              [a._id]: {
                                ...prescForm[a._id],
                                medicines: e.target.value,
                              },
                            })
                          }
                        />

                        <button
                          className="save-prescription-btn"
                          onClick={() =>
                            submitPrescription(a._id)
                          }
                        >
                          <i className="bi bi-save"></i>
                          Save Prescription
                        </button>

                      </div>
                    )}

                  </div>
                )}

              </div>
            );
          })}

      </div>
    </div>
  );
}