// Practical 5: Controlled React Form with Validation & Dynamic UI
import { useState } from "react";

function UserForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.length < 3) return setError("Name must be at least 3 chars");
    if (!email.includes("@")) return setError("Enter a valid email");

    onAdd({ id: Date.now(), name, email });
    setName("");
    setEmail("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <button type="submit">Add</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default function App() {
  const [users, setUsers] = useState([]);

  return (
    <div>
      <h2>Users Form</h2>
      <UserForm onAdd={(u) => setUsers([...users, u])} />
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} - {u.email}{" "}
            <button onClick={() => setUsers(users.filter((x) => x.id !== u.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
