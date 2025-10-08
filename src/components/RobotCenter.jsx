import React, { useContext } from "react";
import { AuthContext } from "../api/context/AuthContext.jsx";
import api from "../api/axios.js";

export default function RobotCenter() {
  const { user, token } = useContext(AuthContext);

  const generateCRUDComponents = async () => {
    if (!user) return alert("Connecte-toi pour activer le robot !");

    const modules = ["HealthRecords", "Documents", "Appointments", "Reminders", "Subscriptions"];

    try {
      for (const moduleName of modules) {
        const res = await api.post(
          "/robot/generate",
          { moduleName },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log(res.data.message);
      }
      alert("Tous les composants CRUD ont été générés ! Vérifie la console.");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la génération.");
    }
  };

  return (
    <div className="fixed top-4 right-4 p-4 bg-blue-500 text-white rounded shadow-lg z-50">
      <h3 className="font-bold mb-2">RobotCenter</h3>
      <button
        onClick={generateCRUDComponents}
        className="px-4 py-2 bg-white text-blue-500 rounded hover:bg-gray-200"
      >
        Générer les composants CRUD
      </button>
      <p className="mt-2 text-sm">Utilisateur : {user?.name || "Non connecté"}</p>
    </div>
  );
}