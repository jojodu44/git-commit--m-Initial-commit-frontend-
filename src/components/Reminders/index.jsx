import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [form, setForm] = useState({ text: "", date: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      const res = await axios.get("/api/reminders");
      setReminders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/reminders/${editingId}`, form);
      } else {
        await axios.post("/api/reminders", form);
      }
      setForm({ text: "", date: "" });
      setEditingId(null);
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (r) => {
    setForm({ text: r.text, date: r.date });
    setEditingId(r._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/reminders/${id}`);
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Rappels</h2>
      <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2">
        <input
          type="text"
          placeholder="Rappel"
          value={form.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="border p-2 rounded"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </form>
      <ul className="space-y-2">
        {reminders.map((r) => (
          <li key={r._id} className="border p-2 rounded flex justify-between">
            <span>
              {r.text} - {new Date(r.date).toLocaleDateString()}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(r)}
                className="bg-yellow-400 px-2 py-1 rounded"
              >
                Modifier
              </button>
              <button
                onClick={() => handleDelete(r._id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
