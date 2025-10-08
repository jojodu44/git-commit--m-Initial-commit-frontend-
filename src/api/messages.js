import api from "./index.js";

export const getMessages = async () => {
  const response = await api.get("/messages");
  return response.data;
};

export const sendMessage = async (messageData) => {
  const response = await api.post("/messages", messageData);
  return response.data;
};