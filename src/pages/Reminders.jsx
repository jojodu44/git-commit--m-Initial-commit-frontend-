import React, { useEffect, useState } from "react";
import { fetchReminders, createReminder, toggleReminder } from "../api/healthApi";

export default function Reminders() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ pet: "", title: "", date: "" });

  useEffect(()=>{ fetchReminders().then(r=>setList(r.data)).catch(console.error); }, []);

  const add = async (e) => {
    e.preventDefault();
    const res = await createReminder(form);
    setList(prev => [res.data, ...prev]);
    setForm({ pet: "", title: "", date: "" });
  };

  const toggle = async (id) => {
    const res = await toggleReminder(id);
    setList(prev => prev.map(x => x._id===id ? res.data : x));
  };

  return (
    <div>
      <h2>Rappels</h2>
      <form onSubmit={add}>
        <input placeholder="petId" value={form.pet} onChange={e=>setForm({...form,pet:e.target.value})} required />
        <input placeholder="Titre" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
        <input type="datetime-local" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required />
        <button>Ajouter</button>
      </form>

      <ul>
        {list.map(r => (
          <li key={r._id}>
            <input type="checkbox" checked={r.isDone} onChange={()=>toggle(r._id)} />
            {r.title} — {new Date(r.date).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}