import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createBook } from '../../api/books.api.jsx';

export default function AddBook() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [bookUrl, setBookUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [language, setLanguage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await createBook({ title, author, description, bookUrl: bookUrl || undefined, coverUrl: coverUrl || undefined, language: language || undefined });
      if (!res.ok) throw new Error(res.message || 'Failed');
      navigate(`/books/${res.data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>Add Book</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={onSubmit} className="form">
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Author
          <input value={author} onChange={(e) => setAuthor(e.target.value)} required />
        </label>
        <label>
          Language (optional)
          <input value={language} onChange={(e) => setLanguage(e.target.value)} placeholder="Pashto/Dari/English" />
        </label>
        <label>
          Book URL (optional)
          <input value={bookUrl} onChange={(e) => setBookUrl(e.target.value)} placeholder="https://..." />
        </label>
        <label>
          Cover URL (optional)
          <input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="https://..." />
        </label>
        <label>
          Description (optional)
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
        </label>
        <button className="btn primary" disabled={loading}>
          {loading ? '...' : 'Create'}
        </button>
      </form>
    </div>
  );
}
