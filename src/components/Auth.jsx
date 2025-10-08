import React, { useState } from "react";
import { login, register } from "../api/auth.js";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const data = await login(email, password);
      alert("Connecté ! Token: " + data.token);
    } catch (err) {
      alert("Erreur: " + err.message);
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Connexion</h2>
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2 mb-2 w-full" />
      <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} className="border p-2 mb-2 w-full" />
      <button onClick={handleLogin} className="btn btn-primary">Se connecter</button>
    </div>
  );
}