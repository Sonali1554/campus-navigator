import { useEffect, useState } from "react";

export default function AdminPanel() {
  const [pois, setPois] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    latitude: "",
    longitude: "",
  });

  // 🔄 Load POIs
  const loadPOIs = () => {
    fetch("http://localhost:5000/api/pois")
      .then((res) => res.json())
      .then((data) => setPois(data));
  };

  useEffect(() => {
    loadPOIs();
  }, []);

  // ➕ Add POI
  const handleSubmit = async () => {
    await fetch("http://localhost:5000/api/pois", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      }),
    });

    setForm({
      name: "",
      category: "",
      description: "",
      latitude: "",
      longitude: "",
    });

    loadPOIs();
  };

  // ❌ Delete POI
  const deletePOI = async (id) => {
    await fetch(`http://localhost:5000/api/pois/${id}`, {
      method: "DELETE",
    });
    loadPOIs();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Panel – Campus Navigator</h2>

      {/* ➕ ADD FORM */}
      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input placeholder="Category" value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })} />

        <input placeholder="Description" value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />

        <input placeholder="Latitude" value={form.latitude}
          onChange={(e) => setForm({ ...form, latitude: e.target.value })} />

        <input placeholder="Longitude" value={form.longitude}
          onChange={(e) => setForm({ ...form, longitude: e.target.value })} />

        <button onClick={handleSubmit}>Add POI</button>
      </div>

      {/* 📋 POI LIST */}
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {pois.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>
                <button onClick={() => deletePOI(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
