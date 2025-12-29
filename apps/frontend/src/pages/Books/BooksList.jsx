import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listBooks } from '../../api/books.api.jsx';

export default function BooksList() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const res = await listBooks(q);
      if (!res.ok) throw new Error(res.message || 'Failed to load');
      setItems(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h1>Books</h1>

      <div className="row">
        <input
          className="input"
          placeholder="Search by title or author..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn" onClick={load}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {items.map((b) => (
          <Link key={b.id} className="card link" to={`/books/${b.id}`}>
            <h3>{b.title}</h3>
            <p className="muted">{b.author}</p>
            {b.category?.name && <p className="tag">{b.category.name}</p>}
            {b.description && <p className="clamp">{b.description}</p>}
          </Link>
        ))}
      </div>

      {!loading && items.length === 0 && <p>No books found.</p>}
    </div>
  );
}
