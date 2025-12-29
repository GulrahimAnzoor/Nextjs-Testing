import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="navbar">
      <div className="nav-inner">
        <Link className="brand" to="/">Library</Link>
        <div className="links">
          <Link to="/books">Books</Link>
          {isAuthenticated && <Link to="/books/add">Add Book</Link>}
          {isAuthenticated && <Link to="/profile">Profile</Link>}
          {!isAuthenticated ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <button className="btn" onClick={logout}>
              Logout {user?.name ? `(${user.name})` : ''}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
