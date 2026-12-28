// Practical 7: React API Fetch with Loading, Error, Search & Pagination
import { useEffect, useState } from "react";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 5;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load posts");
        setLoading(false);
      });
  }, []);

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );
  const items = filtered.slice((page - 1) * perPage, page * perPage);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Posts</h2>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
      />

      <ul>
        {items.map((p) => <li key={p.id}>{p.title}</li>)}
      </ul>

      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      <span> Page {page} </span>
      <button disabled={page * perPage >= filtered.length} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}
