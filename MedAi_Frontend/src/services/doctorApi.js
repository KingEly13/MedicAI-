import api from "./axiosConfig";

// Get all doctors
export const getDoctors = async () => {
  const res = await api.get("/doctors");
  return res.data;
};

// Get doctor by user_id
export const getDoctorByUserId = async (userId) => {
  const res = await api.get(`/doctors/by-user/${userId}`);
  return res.data;
};

// Create doctor
export const createDoctor = async (doctorData) => {
  const res = await api.post("/doctors", doctorData);
  return res.data;
};

// Update doctor
export const updateDoctor = async (doctorId, doctorData) => {
  const res = await api.put(`/doctors/${doctorId}`, doctorData);
  return res.data;
};

// Delete doctor
export const deleteDoctor = async (doctorId) => {
  const res = await api.delete(`/doctors/${doctorId}`);
  return res.data;
};
