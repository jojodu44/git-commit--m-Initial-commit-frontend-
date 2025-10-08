import React, { createContext, useState, useEffect } from "react";
import api from "../axios";

// Création du contexte
export const AuthContext = createContext();

// Fournisseur global d’authentification
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  // Vérifie le token au chargement
  useEffect(() => {
    const verifyUser = async () => {
      if (token) {
        try {
          const res = await api.get("/users/me"); // le token est déjà envoyé par l'intercepteur
          setUser(res.data);
        } catch (err) {
          console.error("Token invalide :", err.response?.data);
          logout();
        }
      }
      setLoading(false);
    };
    verifyUser();
  }, [token]);

  // Connexion ou inscription réussie
  const login = (data) => {
    localStorage.setItem("token", data.token); // ✅ stocker le token
    setToken(data.token);
    setUser(data.user || null);
  };

  // Déconnexion
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};