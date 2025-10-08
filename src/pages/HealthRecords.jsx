import React, { useEffect, useState } from "react";
import { fetchHealthRecords, createHealthRecord } from "../api/healthApi";

export default function HealthRecords({ petId }) {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ type: "", description: "", date: "" });

  useEffect(() => {
    if (!petId) return;
    fetchHealthRecords(petId).then(r => setRecords(r.data)).catch(console.error);
  }, [petId]);

  const submit = async (e) => {
    e.preventDefault();
    const res = await createHealthRecord(petId, form);
    setRecords(prev => [res.data, ...prev]);
    setForm({ type: "", description: "", date: "" });
  };

  return (
    <div>
      <h2>Carnet de santé</h2>
      <form onSubmit={submit} className="space-y-2">
        <input value={form.type} onChange={e=>setForm({...form,type:e.target.value})} placeholder="Type (vaccin...)" required />
        <input value={form.date} onChange={e=>setForm({...form,date:e.target.value})} type="date" />
        <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" />
        <button>Ajouter</button>
      </form>

      <ul>
        {records.map(r => (
          <li key={r._id}>
            <strong>{r.type}</strong> — {new Date(r.date).toLocaleDateString()}<br/>
            {r.description}
          </li>
        ))}
      </ul>
    </div>
  );
}