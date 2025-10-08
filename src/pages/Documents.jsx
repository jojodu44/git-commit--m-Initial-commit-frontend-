import React, { useEffect, useState } from "react";
import { fetchDocumentsByPet, uploadDocument } from "../api/healthApi";

export default function Documents({ petId }) {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");

  useEffect(()=>{ if(petId) fetchDocumentsByPet(petId).then(r=>setDocs(r.data)); }, [petId]);

  const submit = async (e) => {
    e.preventDefault();
    // Ici j'utilise une approche simple: tu dois uploader et récupérer une URL via S3/Cloudinary.
    // Pour l'instant on suppose que `fileUrl` est fourni (ou le backend gère l'upload).
    if (!name) return alert("Nom requis");
    const res = await uploadDocument({ pet: petId, name, fileUrl: "https://example.com/fake.pdf" });
    setDocs(prev => [res.data, ...prev]);
    setName("");
    setFile(null);
  };

  return (
    <div>
      <h2>Documents</h2>
      <form onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Nom du document" required />
        <input type="file" onChange={e=>setFile(e.target.files[0])} />
        <button>Uploader</button>
      </form>

      <ul>
        {docs.map(d => (
          <li key={d._id}><a href={d.fileUrl} target="_blank" rel="noreferrer">{d.name}</a> — {new Date(d.createdAt).toLocaleDateString()}</li>
        ))}
      </ul>
    </div>
  );
}