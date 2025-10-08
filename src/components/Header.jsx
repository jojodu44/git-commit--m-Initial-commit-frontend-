import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">🐾 Mon Santé Animal</h1>
      <nav className="space-x-4">
        <Link to="/" className="hover:underline">Accueil</Link>
        <Link to="/login" className="hover:underline">Connexion</Link>
        <Link to="/register" className="hover:underline">Inscription</Link>
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <Link to="/pets" className="hover:underline">Animaux</Link>
        <Link to="/messages" className="hover:underline">Messages</Link>
        <Link to="/reminders" className="hover:underline">Rappels</Link>
        <Link to="/subscriptions" className="hover:underline">Abonnements</Link>
      </nav>
    </header>
  );
}