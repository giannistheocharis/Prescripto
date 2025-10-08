import { createContext, useEffect, useState } from 'react';
import { API } from '../Api';              

export const AppContext = createContext();

export default function AppContextProvider({ children }) {
  
  const [doctors, setDoctors] = useState([]);

  
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  
  const currencySymbol = '€';

  
  useEffect(() => {
    const t = localStorage.getItem('token');
    const u = localStorage.getItem('user');
    if (t) setToken(t);
    if (u) {
      try { setUser(JSON.parse(u)); } catch {}
    }
  }, []);

 
  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch(API.doctors);
        if (!res.ok) throw new Error(`Failed to load doctors (${res.status})`);

        const data = await res.json();
        setDoctors(data);
      } catch (e) {
        console.error('Failed to fetch doctors:', e);
      }
    })();
  }, [token]); 

 
  const login = async (email, password) => {
    const res = await fetch(API.login, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const msg = await res.text().catch(() => 'Login failed');
      throw new Error(msg || 'Login failed');
    }

    const data = await res.json();

    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    return data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const authFetch = (url, opts = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    return fetch(url, { ...opts, headers });
  };

  const value = {
    // doctors
    doctors,
    currencySymbol,
    // auth
    user,
    token,
    login,
    logout,
    authFetch,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
