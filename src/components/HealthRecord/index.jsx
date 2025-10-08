import React, { useState, useEffect } from "react";
import api from "../../api/axios";

export default function HealthRecords() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ title: "", date: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await api.get("/health-records");
      setRecords(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/health-records/${editingId}`, form);
        setRecords(records.map(r => r._id === editingId ? { ...r, ...form } : r));
        setEditingId(null);
      } else {
        const res = await api.post("/health-records", form);
        setRecords([...records, res.data]);
      }
      setForm({ title: "", date: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (record) => {
    setForm({ title: record.title, date: record.date });
    setEditingId(record._id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/health-records/${id}`);
      setRecords(records.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Health Records</h2>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Titre"
          className="border p-2 rounded flex-1"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      {/* Liste des enregistrements */}
      <ul>
        {records.map(r => (
          <li key={r._id} className="flex justify-between border-b py-2">
            <div>
              <span className="font-bold">{r.title}</span> - <span>{r.date}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(r)}
                className="px-2 py-1 bg-yellow-400 text-white rounded"
              >
                Éditer
              </button>
              <button
                onClick={() => handleDelete(r._id)}
                className="px-2 py-1 bg-red-500 text-white rounded"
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
