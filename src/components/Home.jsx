import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center p-10">
      <h1 className="text-4xl font-bold">🐾 Mon Santé Animal</h1>
      <p className="mt-4 text-lg">
        Gérez la santé et le bien-être de vos animaux de compagnie en toute simplicité.
      </p>
      <div className="mt-6 space-x-4">
        <Link to="/login" className="btn btn-primary">Se connecter</Link>
        <Link to="/dashboard" className="btn btn-secondary">Découvrir nos services</Link>
      </div>
    </div>
  );
}
