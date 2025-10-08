// frontend/src/api/healthApi.js
import API from "./axios";

export const fetchHealthRecords = (petId) => API.get(`/health-records/${petId}`);
export const createHealthRecord = (petId, body) => API.post(`/health-records/${petId}`, body);

export const fetchReminders = () => API.get("/reminders");
export const createReminder = (body) => API.post("/reminders", body);
export const toggleReminder = (id) => API.put(`/reminders/${id}/toggle`);

export const fetchDocumentsByPet = (petId) => API.get(`/documents/pet/${petId}`);
export const uploadDocument = (body) => API.post(`/documents`, body);

export const fetchAppointments = () => API.get("/appointments");
export const createAppointment = (body) => API.post("/appointments", body);