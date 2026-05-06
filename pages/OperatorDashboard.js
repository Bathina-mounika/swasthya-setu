import React, { useState, useEffect } from "react";
import {
  getHospitals,
  getDepartmentsByHospital,
  getDoctorsByDepartment,
  addPatient,
  bookAppointment,
  getPatients,
} from "../services/api";

function OperatorDashboard() {
  const [activeTab, setActiveTab] = useState("register");
  const [hospitals, setHospitals] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointment, setAppointment] = useState(null);

  const [patientForm, setPatientForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    operator: { id: "" },
  });

  const [appointmentForm, setAppointmentForm] = useState({
    patient: { id: "" },
    doctor: { id: "" },
    appointmentDate: "",
    timeSlot: "",
    bookedBy: { id: "" },
  });

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const h = await getHospitals();
    setHospitals(h.data);
    const p = await getPatients();
    setPatients(p.data);
  };

  const handleHospitalChange = async (hospitalId) => {
    const d = await getDepartmentsByHospital(hospitalId);
    setDepartments(d.data);
    setDoctors([]);
  };

  const handleDepartmentChange = async (deptId) => {
    const doc = await getDoctorsByDepartment(deptId);
    setDoctors(doc.data);
  };

  const handleRegisterPatient = async (e) => {
    e.preventDefault();
    const data = {
      ...patientForm,
      age: parseInt(patientForm.age),
      operator: { id: user.id },
    };
    await addPatient(data);
    alert("Patient registered successfully!");
    setPatientForm({
      name: "",
      age: "",
      gender: "",
      phone: "",
      address: "",
      operator: { id: "" },
    });
    const p = await getPatients();
    setPatients(p.data);
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    const data = {
      ...appointmentForm,
      bookedBy: { id: user.id },
    };
    const response = await bookAppointment(data);
    setAppointment(response.data);
    alert("Appointment booked! Queue Number: " + response.data.queueNumber);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>👩‍💼 Operator Dashboard</h2>
        <p>Welcome, {user.name}!</p>
      </div>

      <div style={styles.tabs}>
        {["register", "appointment", "patients"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...styles.tab,
              ...(activeTab === tab ? styles.activeTab : {}),
            }}
          >
            {tab === "register"
              ? "Register Patient"
              : tab === "appointment"
                ? "Book Appointment"
                : "All Patients"}
          </button>
        ))}
      </div>

      {activeTab === "register" && (
        <div style={styles.section}>
          <h3>Register New Patient</h3>
          <form onSubmit={handleRegisterPatient} style={styles.form}>
            <input
              style={styles.input}
              placeholder="Patient Name"
              value={patientForm.name}
              onChange={(e) =>
                setPatientForm({ ...patientForm, name: e.target.value })
              }
              required
            />
            <input
              style={styles.input}
              placeholder="Age"
              type="number"
              value={patientForm.age}
              onChange={(e) =>
                setPatientForm({ ...patientForm, age: e.target.value })
              }
              required
            />
            <select
              style={styles.input}
              value={patientForm.gender}
              onChange={(e) =>
                setPatientForm({ ...patientForm, gender: e.target.value })
              }
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input
              style={styles.input}
              placeholder="Phone"
              value={patientForm.phone}
              onChange={(e) =>
                setPatientForm({ ...patientForm, phone: e.target.value })
              }
              required
            />
            <input
              style={styles.input}
              placeholder="Address"
              value={patientForm.address}
              onChange={(e) =>
                setPatientForm({ ...patientForm, address: e.target.value })
              }
              required
            />
            <button type="submit" style={styles.button}>
              Register Patient
            </button>
          </form>
        </div>
      )}

      {activeTab === "appointment" && (
        <div style={styles.section}>
          <h3>Book Appointment</h3>
          <form onSubmit={handleBookAppointment} style={styles.form}>
            <select
              style={styles.input}
              onChange={(e) => handleHospitalChange(e.target.value)}
              required
            >
              <option value="">Select Hospital</option>
              {hospitals.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>
            <select
              style={styles.input}
              onChange={(e) => handleDepartmentChange(e.target.value)}
              required
            >
              <option value="">Select Department</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <select
              style={styles.input}
              value={appointmentForm.doctor.id}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  doctor: { id: e.target.value },
                })
              }
              required
            >
              <option value="">Select Doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} - {d.specialization}
                </option>
              ))}
            </select>
            <select
              style={styles.input}
              value={appointmentForm.patient.id}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  patient: { id: e.target.value },
                })
              }
              required
            >
              <option value="">Select Patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} - {p.phone}
                </option>
              ))}
            </select>
            <input
              style={styles.input}
              type="date"
              value={appointmentForm.appointmentDate}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  appointmentDate: e.target.value,
                })
              }
              required
            />
            <select
              style={styles.input}
              value={appointmentForm.timeSlot}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  timeSlot: e.target.value,
                })
              }
              required
            >
              <option value="">Select Time Slot</option>
              <option>09:00 AM - 09:30 AM</option>
              <option>09:30 AM - 10:00 AM</option>
              <option>10:00 AM - 10:30 AM</option>
              <option>10:30 AM - 11:00 AM</option>
              <option>11:00 AM - 11:30 AM</option>
              <option>11:30 AM - 12:00 PM</option>
              <option>02:00 PM - 02:30 PM</option>
              <option>02:30 PM - 03:00 PM</option>
              <option>03:00 PM - 03:30 PM</option>
            </select>
            <button type="submit" style={styles.button}>
              Book Appointment
            </button>
          </form>

          {appointment && (
            <div style={styles.tokenSlip}>
              <h3>🎫 Token Slip</h3>
              <p>
                <b>Queue Number:</b>
                {appointment.queueNumber}
              </p>
              <p>
                <b>Date:</b>
                {appointment.appointmentDate}
              </p>
              <p>
                <b>Time:</b>
                {appointment.timeSlot}
              </p>
              <p>
                <b>Status:</b>
                {appointment.status}
              </p>
              <button onClick={() => window.print()} style={styles.printButton}>
                🖨️ Print Token Slip
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === "patients" && (
        <div style={styles.section}>
          <h3>All Registered Patients</h3>
          {patients.map((p) => (
            <div key={p.id} style={styles.card}>
              <b>{p.name}</b> | Age: {p.age} |{p.gender} | {p.phone} |{" "}
              {p.address}
            </div>
          ))}
        </div>
      )}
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
  tabs: { display: "flex", marginBottom: "20px", gap: "10px" },
  tab: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: "#ddd",
  },
  activeTab: { backgroundColor: "#17365D", color: "white" },
  section: { backgroundColor: "white", padding: "20px", borderRadius: "10px" },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    fontSize: "14px",
  },
  button: {
    padding: "10px",
    backgroundColor: "#17365D",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
  },
  card: {
    padding: "10px",
    backgroundColor: "#f9f9f9",
    borderRadius: "5px",
    marginBottom: "10px",
    border: "1px solid #eee",
  },
  tokenSlip: {
    backgroundColor: "#e8f5e9",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
    border: "2px solid #4caf50",
  },
  printButton: {
    padding: "10px 20px",
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default OperatorDashboard;
