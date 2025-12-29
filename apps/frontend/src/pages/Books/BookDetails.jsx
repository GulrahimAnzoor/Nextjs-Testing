import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getBook } from '../../api/books.api.jsx';
import { addReview } from '../../api/reviews.api.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [msg, setMsg] = useState('');
  const { isAuthenticated } = useAuth();

  async function load() {
    setLoading(true);
    setError('');
    try {
      const res = await getBook(id);
      if (!res.ok) throw new Error(res.message || 'Failed to load');
      setBook(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function submitReview(e) {
    e.preventDefault();
    setMsg('');
    try {
      const res = await addReview({ bookId: Number(id), rating: Number(rating), comment });
      if (!res.ok) throw new Error(res.message || 'Failed');
      setComment('');
      setMsg('Review saved');
      await load();
    } catch (err) {
      setMsg(err.message);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!book) return <p>Not found.</p>;

  return (
    <div>
      <h1>{book.title}</h1>
      <p className="muted">{book.author}</p>
      {book.category?.name && <p className="tag">{book.category.name}</p>}
      {book.description && <p>{book.description}</p>}
      {book.bookUrl && (
        <p>
          <a href={book.bookUrl} target="_blank" rel="noreferrer">Open book file</a>
        </p>
      )}

      <h2>Reviews</h2>
      {book.reviews?.length ? (
        <div className="stack">
          {book.reviews.map((r) => (
            <div key={r.id} className="card">
              <div className="row-between">
                <strong>{r.user?.name || 'User'}</strong>
                <span className="tag">⭐ {r.rating}</span>
              </div>
              {r.comment && <p>{r.comment}</p>}
            </div>
          ))}
        </div>
      ) : (
        <p>No reviews yet.</p>
      )}

      {isAuthenticated ? (
        <div className="card">
          <h3>Add / Update your review</h3>
          {msg && <p className={msg === 'Review saved' ? 'success' : 'error'}>{msg}</p>}
          <form onSubmit={submitReview} className="form">
            <label>
              Rating
              <select value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value={5}>5</option>
                <option value={4}>4</option>
                <option value={3}>3</option>
                <option value={2}>2</option>
                <option value={1}>1</option>
              </select>
            </label>
            <label>
              Comment
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} />
            </label>
            <button className="btn primary">Save review</button>
          </form>
        </div>
      ) : (
        <p className="muted">Login to add a review.</p>
      )}
    </div>
  );
}
