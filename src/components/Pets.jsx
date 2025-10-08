import React, { useEffect, useState } from "react";
import { getPets } from "../api/pets.js";

export default function Pets() {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    getPets().then(data => setPets(data));
  }, []);

  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold mb-2">Mes Animaux</h2>
      <ul>
        {pets.map(pet => (
          <li key={pet._id}>{pet.name} ({pet.type})</li>
        ))}
      </ul>
    </div>
  );
}