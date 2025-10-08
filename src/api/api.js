// Ici tu mettras toutes les fonctions pour appeler ton backend
const API_URL = "http://localhost:5000/api";

export const fetchUsers = async () => {
  const res = await fetch(`${API_URL}/users`);
  return res.json();
};