import React, { useContext } from "react";
import { AuthContext } from "../api/context/AuthContext.jsx";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Bienvenue, {user?.name}</h2>
      <p className="mb-4">Tableau de bord de l'utilisateur.</p>
      <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
      >
        Se déconnecter
      </button>
    </div>
  );
}
