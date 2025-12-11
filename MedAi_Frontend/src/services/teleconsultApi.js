import axiosInstance from "./axiosConfig"; // ton axios configuré pour le gateway

// --- CREATE session ---
export const createSession = async (sessionData) => {
  const response = await axiosInstance.post("consultations/", sessionData);
  return response.data;
};

// --- GET all sessions ---
export const getAllSessions = async () => {
  const response = await axiosInstance.get("consultations/");
  return response.data;
};

// --- GET session by consult_id ---
export const getSessionById = async (id) => {
  const response = await axiosInstance.get(`consultations/${id}`);
  return response.data;
};

// --- UPDATE session ---
export const updateSession = async (id, sessionData) => {
  const response = await axiosInstance.put(`consultations/${id}`, sessionData);
  return response.data;
};

// --- DELETE session ---
export const deleteSession = async (id) => {
  const response = await axiosInstance.delete(`consultations/${id}`);
  return response.data;
};
