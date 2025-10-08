import api from "./index.js";

export const getReminders = async () => {
  const response = await api.get("/reminders");
  return response.data;
};

export const addReminder = async (reminderData) => {
  const response = await api.post("/reminders", reminderData);
  return response.data;
};