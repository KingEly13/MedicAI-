import axiosInstance from "./axiosConfig"; // ton axios configuré pour le gateway

// --- CREATE chat ---
export const createChat = async (chatData) => {
  const response = await axiosInstance.post("chats/", chatData);
  return response.data;
};

// --- GET all chats ---
export const getAllChats = async () => {
  const response = await axiosInstance.get("chats/");
  return response.data;
};

// --- GET chat by chat_id ---
export const getChatById = async (id) => {
  const response = await axiosInstance.get(`chats/${id}`);
  return response.data;
};

// --- UPDATE chat ---
export const updateChat = async (id, chatData) => {
  const response = await axiosInstance.put(`chats/${id}`, chatData);
  return response.data;
};

// --- DELETE chat ---
export const deleteChat = async (id) => {
  const response = await axiosInstance.delete(`chats/${id}`);
  return response.data;
};

// --- GET chats by user_id ---
export const getChatsByUser = async (userId) => {
  const response = await axiosInstance.get(`chats/?user_id=${userId}`);
  return response.data;
};


