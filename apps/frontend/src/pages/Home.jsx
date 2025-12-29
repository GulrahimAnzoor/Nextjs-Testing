import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>Library System</h1>
      <p>Browse and read books. Admin/users can add books after login.</p>
      <p><Link to="/books">Go to Books →</Link></p>
    </div>
  );
}
