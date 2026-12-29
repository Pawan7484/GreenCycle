import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from './api';

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('gc_token'));
  const [summary, setSummary] = useState(null);

  // Wallet / stats dobara load karne ke liye (deposit ya redeem ke baad call hota hai)
  const refresh = useCallback(async () => {
    try { setSummary(await api('/me/summary')); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    if (token) refresh(); else setSummary(null);
  }, [token, refresh]);

  const login = (data) => {
    localStorage.setItem('gc_token', data.token);
    setToken(data.token);
  };
  const logout = () => {
    localStorage.removeItem('gc_token');
    setToken(null);
  };

  return (
    <AuthCtx.Provider value={{ token, summary, refresh, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}
