import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);

export const getHospitals = () => api.get("/hospitals");
export const addHospital = (data) => api.post("/hospitals", data);

export const getDepartments = () => api.get("/departments");
export const getDepartmentsByHospital = (id) =>
  api.get(`/departments/hospital/${id}`);

export const getDoctors = () => api.get("/doctors");
export const getDoctorsByDepartment = (id) =>
  api.get(`/doctors/department/${id}`);

export const addPatient = (data) => api.post("/patients", data);
export const getPatients = () => api.get("/patients");

export const bookAppointment = (data) => api.post("/appointments", data);
export const getAppointments = () => api.get("/appointments");
export const getAppointmentsByDoctor = (id) =>
  api.get(`/appointments/doctor/${id}`);
export const updateAppointmentStatus = (id, status) =>
  api.put(`/appointments/${id}/status?status=${status}`);
export const addDepartment = (data) => api.post("/departments", data);

export const addDoctor = (data) => api.post("/doctors", data);
