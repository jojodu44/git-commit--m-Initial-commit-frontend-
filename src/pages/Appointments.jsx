import React, { useEffect, useState } from "react";
import { fetchAppointments, createAppointment } from "../api/healthApi";

export default function Appointments() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ pet: "", title: "", date: "", location: "" });

  useEffect(()=>{ fetchAppointments().then(r=>setList(r.data)).catch(console.error); }, []);

  const add = async (e) => {
    e.preventDefault();
    const res = await createAppointment(form);
    setList(prev => [res.data, ...prev]);
    setForm({ pet: "", title: "", date: "", location: "" });
  };

  return (
    <div>
      <h2>Agenda / RDV</h2>
      <form onSubmit={add}>
        <input placeholder="petId" value={form.pet} onChange={e=>setForm({...form,pet:e.target.value})} required />
        <input placeholder="Titre" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
        <input type="datetime-local" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required />
        <input placeholder="Lieu" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />
        <button>Ajouter</button>
      </form>

      <ul>
        {list.map(a => (
          <li key={a._id}>{a.title} - {new Date(a.date).toLocaleString()} ({a.location || "—"})</li>
        ))}
      </ul>
    </div>
  );
}