import React, { createContext, useContext, useMemo, useState } from 'react';
import { clearAuth, getStoredUser, getToken, setAuth } from '../utils/storage.jsx';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser());
  const [token, setToken] = useState(getToken());

  const value = useMemo(() => ({
    user,
    token,
    isAuthenticated: Boolean(token),
    setSession: (data) => {
      setToken(data.token);
      setUser(data.user);
      setAuth({ token: data.token, user: data.user });
    },
    logout: () => {
      setToken(null);
      setUser(null);
      clearAuth();
    }
  }), [user, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
