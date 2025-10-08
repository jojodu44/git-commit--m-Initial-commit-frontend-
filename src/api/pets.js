import api from "./index.js";

export const getPets = async () => {
  const response = await api.get("/pets");
  return response.data;
};

export const addPet = async (petData) => {
  const response = await api.post("/pets", petData);
  return response.data;
};