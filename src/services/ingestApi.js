import axiosInstance from "./axiosConfig";

// --- UPLOAD document via Ingest ---
export const uploadDocument = async (file, userId) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("user_id", userId);

  const response = await axiosInstance.post("/ingest/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data", // seulement ici
    },
  });
  return response.data;
};

   