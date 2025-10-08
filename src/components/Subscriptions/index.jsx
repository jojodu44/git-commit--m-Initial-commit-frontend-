import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Subscriptions() {
  const [subs, setSubs] = useState([]);
  const [form, setForm] = useState({ plan: "", startDate: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchSubs();
  }, []);

  const fetchSubs = async () => {
    try {
      const res = await axios.get("/api/subscriptions");
      setSubs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/subscriptions/${editingId}`, form);
      } else {
        await axios.post("/api/subscriptions", form);
      }
      setForm({ plan: "", startDate: "" });
      setEditingId(null);
      fetchSubs();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (s) => {
    setForm({ plan: s.plan, startDate: s.startDate });
    setEditingId(s._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/subscriptions/${id}`);
      fetchSubs();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Abonnements</h2>
      <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2">
        <input
          type="text"
          placeholder="Plan"
          value={form.plan}
          onChange={(e) => setForm({ ...form, plan: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          type="date"
          value={form.startDate}
          onChange={(e) => setForm({ ...form, startDate: e.target.value })}
          className="border p-2 rounded"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </form>
      <ul className="space-y-2">
        {subs.map((s) => (
          <li key={s._id} className="border p-2 rounded flex justify-between">
            <span>
              {s.plan} - {new Date(s.startDate).toLocaleDateString()}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(s)}
                className="bg-yellow-400 px-2 py-1 rounded"
              >
                Modifier
              </button>
              <button
                onClick={() => handleDelete(s._id)}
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