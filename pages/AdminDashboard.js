import React, { useState, useEffect } from "react";
import {
  getHospitals,
  addHospital,
  getDepartments,
  addDepartment,
  getDoctors,
  addDoctor,
} from "../services/api";

function AdminDashboard() {
  const [hospitals, setHospitals] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [activeTab, setActiveTab] = useState("hospitals");

  const [hospitalForm, setHospitalForm] = useState({
    name: "",
    location: "",
    contact: "",
  });
  const [departmentForm, setDepartmentForm] = useState({
    name: "",
    hospital: { id: "" },
  });
  const [doctorForm, setDoctorForm] = useState({
    name: "",
    specialization: "",
    availableDays: "",
    department: { id: "" },
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const h = await getHospitals();
    setHospitals(h.data);
    const d = await getDepartments();
    setDepartments(d.data);
    const doc = await getDoctors();
    setDoctors(doc.data);
  };

  const handleAddHospital = async (e) => {
    e.preventDefault();
    await addHospital(hospitalForm);
    setHospitalForm({ name: "", location: "", contact: "" });
    loadData();
    alert("Hospital added successfully!");
  };

  const handleAddDepartment = async (e) => {
    e.preventDefault();
    await addDepartment(departmentForm);
    setDepartmentForm({ name: "", hospital: { id: "" } });
    loadData();
    alert("Department added successfully!");
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    await addDoctor(doctorForm);
    setDoctorForm({
      name: "",
      specialization: "",
      availableDays: "",
      department: { id: "" },
    });
    loadData();
    alert("Doctor added successfully!");
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>🏥 Admin Dashboard</h2>
        <p>Welcome, {user.name}!</p>
      </div>

      <div style={styles.tabs}>
        {["hospitals", "departments", "doctors"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...styles.tab,
              ...(activeTab === tab ? styles.activeTab : {}),
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === "hospitals" && (
        <div style={styles.section}>
          <h3>Add Hospital</h3>
          <form onSubmit={handleAddHospital} style={styles.form}>
            <input
              style={styles.input}
              placeholder="Hospital Name"
              value={hospitalForm.name}
              onChange={(e) =>
                setHospitalForm({ ...hospitalForm, name: e.target.value })
              }
              required
            />
            <input
              style={styles.input}
              placeholder="Location"
              value={hospitalForm.location}
              onChange={(e) =>
                setHospitalForm({ ...hospitalForm, location: e.target.value })
              }
              required
            />
            <input
              style={styles.input}
              placeholder="Contact"
              value={hospitalForm.contact}
              onChange={(e) =>
                setHospitalForm({ ...hospitalForm, contact: e.target.value })
              }
              required
            />
            <button type="submit" style={styles.button}>
              Add Hospital
            </button>
          </form>
          <h3>All Hospitals</h3>
          {hospitals.map((h) => (
            <div key={h.id} style={styles.card}>
              <b>{h.name}</b> | {h.location}| {h.contact}
            </div>
          ))}
        </div>
      )}

      {activeTab === "departments" && (
        <div style={styles.section}>
          <h3>Add Department</h3>
          <form onSubmit={handleAddDepartment} style={styles.form}>
            <input
              style={styles.input}
              placeholder="Department Name"
              value={departmentForm.name}
              onChange={(e) =>
                setDepartmentForm({ ...departmentForm, name: e.target.value })
              }
              required
            />
            <select
              style={styles.input}
              value={departmentForm.hospital.id}
              onChange={(e) =>
                setDepartmentForm({
                  ...departmentForm,
                  hospital: { id: e.target.value },
                })
              }
              required
            >
              <option value="">Select Hospital</option>
              {hospitals.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>
            <button type="submit" style={styles.button}>
              Add Department
            </button>
          </form>
          <h3>All Departments</h3>
          {departments.map((d) => (
            <div key={d.id} style={styles.card}>
              <b>{d.name}</b> | Hospital: {d.hospital?.name}
            </div>
          ))}
        </div>
      )}

      {activeTab === "doctors" && (
        <div style={styles.section}>
          <h3>Add Doctor</h3>
          <form onSubmit={handleAddDoctor} style={styles.form}>
            <input
              style={styles.input}
              placeholder="Doctor Name"
              value={doctorForm.name}
              onChange={(e) =>
                setDoctorForm({ ...doctorForm, name: e.target.value })
              }
              required
            />
            <input
              style={styles.input}
              placeholder="Specialization"
              value={doctorForm.specialization}
              onChange={(e) =>
                setDoctorForm({ ...doctorForm, specialization: e.target.value })
              }
              required
            />
            <input
              style={styles.input}
              placeholder="Available Days"
              value={doctorForm.availableDays}
              onChange={(e) =>
                setDoctorForm({ ...doctorForm, availableDays: e.target.value })
              }
              required
            />
            <select
              style={styles.input}
              value={doctorForm.department.id}
              onChange={(e) =>
                setDoctorForm({
                  ...doctorForm,
                  department: { id: e.target.value },
                })
              }
              required
            >
              <option value="">Select Department</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <button type="submit" style={styles.button}>
              Add Doctor
            </button>
          </form>
          <h3>All Doctors</h3>
          {doctors.map((d) => (
            <div key={d.id} style={styles.card}>
              <b>{d.name}</b> |{d.specialization} |{d.availableDays}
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
};

export default AdminDashboard;
