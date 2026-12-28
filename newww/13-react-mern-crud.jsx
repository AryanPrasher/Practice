// Practical 13: React + Express + MongoDB CRUD
// Backend: http://localhost:5000/api/items
import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/items";

export default function App() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const load = async () => {
    const res = await fetch(API);
    setItems(await res.json());
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const url = editId ? `${API}/${editId}` : API;
    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    setEditId(null);
    load();
  };

  const remove = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div>
      <h2>MERN CRUD</h2>
      <form onSubmit={submit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Item title" />
        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>
      <ul>
        {items.map((item) => (
          <li key={item._id}>
            {item.title}{" "}
            <button onClick={() => { setTitle(item.title); setEditId(item._id); }}>Edit</button>
            <button onClick={() => remove(item._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
