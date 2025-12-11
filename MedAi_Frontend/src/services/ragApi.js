import axiosInstance from "./axiosConfig";

// --- QUERY RAG ---
export const queryRag = async (queryData) => {
  const response = await axiosInstance.post("rag/query", queryData);
  return response.data;
};

// --- STORE document dans RAG ---
export const storeDocument = async (storeData) => {
  const response = await axiosInstance.post("rag/store", storeData);
  return response.data;
};
