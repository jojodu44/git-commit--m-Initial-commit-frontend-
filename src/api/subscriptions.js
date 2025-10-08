import api from "./index.js";

export const getSubscriptions = async () => {
  const response = await api.get("/subscriptions");
  return response.data;
};