// frontend/src/components/PrivateRoute.jsx
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../api/context/AuthContext.jsx";
import Login from "../pages/Login.jsx";       // ✅ chemin corrigé
import Register from "../pages/Register.jsx"; // ✅ chemin corrigé
import Dashboard from "../pages/Dashboard.jsx"; // ✅ chemin corrigé

export default function PrivateRoute({ children }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <p>Chargement...</p>;

  if (!user) {
    // Redirige vers la page de connexion si non connecté
    return <Navigate to="/login" replace />;
  }

  return children;
}
