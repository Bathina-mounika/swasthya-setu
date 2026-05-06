import React, { useState, useEffect } from "react";
import { getAppointments, updateAppointmentStatus } from "../services/api";

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState("ALL");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const response = await getAppointments();
      setAppointments(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    await updateAppointmentStatus(id, status);
    loadAppointments();
    alert("Status updated to " + status);
  };

  const filtered =
    filter === "ALL"
      ? appointments
      : appointments.filter((a) => a.status === filter);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>👨‍⚕️ Doctor Dashboard</h2>
        <p>Welcome, Dr. {user.name}!</p>
      </div>

      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <h3>{appointments.length}</h3>
          <p>Total Appointments</p>
        </div>
        <div style={{ ...styles.statCard, backgroundColor: "#e3f2fd" }}>
          <h3>{appointments.filter((a) => a.status === "CONFIRMED").length}</h3>
          <p>Confirmed</p>
        </div>
        <div style={{ ...styles.statCard, backgroundColor: "#e8f5e9" }}>
          <h3>{appointments.filter((a) => a.status === "COMPLETED").length}</h3>
          <p>Completed</p>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.filterRow}>
          <h3>All Appointments</h3>
          <select
            style={styles.select}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <p style={styles.noData}>No appointments found!</p>
        ) : (
          filtered.map((appointment) => (
            <div key={appointment.id} style={styles.appointmentCard}>
              <div style={styles.cardLeft}>
                <h4>Queue #{appointment.queueNumber}</h4>
                <p>
                  <b>Patient:</b> {appointment.patient?.name}
                </p>
                <p>
                  <b>Date:</b> {appointment.appointmentDate}
                </p>
                <p>
                  <b>Time:</b> {appointment.timeSlot}
                </p>
              </div>
              <div style={styles.cardRight}>
                <span
                  style={{
                    ...styles.statusBadge,
                    backgroundColor:
                      appointment.status === "COMPLETED"
                        ? "#4caf50"
                        : appointment.status === "CANCELLED"
                          ? "#f44336"
                          : "#2196f3",
                  }}
                >
                  {appointment.status}
                </span>
                {appointment.status === "CONFIRMED" && (
                  <div style={styles.actions}>
                    <button
                      onClick={() =>
                        handleUpdateStatus(appointment.id, "COMPLETED")
                      }
                      style={styles.completeBtn}
                    >
                      ✅ Consulted
                    </button>
                    <button
                      onClick={() =>
                        handleUpdateStatus(appointment.id, "CANCELLED")
                      }
                      style={styles.cancelBtn}
                    >
                      ❌ Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#f0f4f8",
    minHeight: "100vh",
  },
  header: {
    backgroundColor: "#17365D",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statsRow: { display: "flex", gap: "15px", marginBottom: "20px" },
  statCard: {
    flex: 1,
    padding: "20px",
    backgroundColor: "#fff3e0",
    borderRadius: "10px",
    textAlign: "center",
  },
  section: { backgroundColor: "white", padding: "20px", borderRadius: "10px" },
  filterRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  select: { padding: "8px", borderRadius: "5px", border: "1px solid #ddd" },
  appointmentCard: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    marginBottom: "10px",
    border: "1px solid #eee",
  },
  cardLeft: { flex: 1 },
  cardRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "10px",
  },
  statusBadge: {
    padding: "5px 10px",
    borderRadius: "15px",
    color: "white",
    fontSize: "12px",
  },
  actions: { display: "flex", gap: "5px" },
  completeBtn: {
    padding: "8px 12px",
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  cancelBtn: {
    padding: "8px 12px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  noData: { textAlign: "center", color: "#999", padding: "20px" },
};

export default DoctorDashboard;
