import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ title: "", date: "", time: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("/api/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/appointments/${editingId}`, form);
      } else {
        await axios.post("/api/appointments", form);
      }
      setForm({ title: "", date: "", time: "" });
      setEditingId(null);
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (app) => {
    setForm({ title: app.title, date: app.date, time: app.time });
    setEditingId(app._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/appointments/${id}`);
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Rendez-vous</h2>
      <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2">
        <input
          type="text"
          placeholder="Titre"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          className="border p-2 rounded"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </form>
      <ul className="space-y-2">
        {appointments.map((a) => (
          <li key={a._id} className="border p-2 rounded flex justify-between">
            <span>
              {a.title} - {new Date(a.date).toLocaleDateString()} {a.time}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(a)}
                className="bg-yellow-400 px-2 py-1 rounded"
              >
                Modifier
              </button>
              <button
                onClick={() => handleDelete(a._id)}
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
