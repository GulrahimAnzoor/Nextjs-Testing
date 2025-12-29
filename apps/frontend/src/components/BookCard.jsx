import React from 'react';
import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <div className="card">
      <div className="card-title">
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </div>
      <div className="muted">Author: {book.author}</div>
      {book.category?.name ? <div className="badge">{book.category.name}</div> : null}
      {book.description ? <p className="card-desc">{book.description}</p> : null}
    </div>
  );
}
