import axiosInstance from "./axiosConfig"; // ton axios configuré pour le gateway ou directement le patient-svc

// --- CREATE patient ---
export const createPatient = async (patientData) => {
  const response = await axiosInstance.post("patients/", patientData);
  return response.data;
};

// --- GET all patients ---
export const getPatients = async () => {
  const response = await axiosInstance.get("patients/");
  return response.data;
};

// --- GET patient by patient_id (anciennement) ---
export const getPatientById = async (id) => {
  const response = await axiosInstance.get(`patients/${id}`);
  return response.data;
};

// --- GET patient by user_id (nouvelle route) ---
export const getPatientByUserId = async (userId) => {
  const response = await axiosInstance.get(`patients/by-user/${userId}`);
  return response.data;
};

// --- UPDATE patient ---
export const updatePatient = async (id, patientData) => {
  const response = await axiosInstance.put(`patients/${id}`, patientData);
  return response.data;
};

// --- DELETE patient ---
export const deletePatient = async (id) => {
  const response = await axiosInstance.delete(`patients/${id}`);
  return response.data;
};
