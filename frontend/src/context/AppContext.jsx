import { createContext, useEffect, useState } from 'react';
import { API } from '../Api';              // έχεις ήδη αυτό το import στο project

export const AppContext = createContext();

export default function AppContextProvider({ children }) {
  // ===== Doctors =====
  const [doctors, setDoctors] = useState([]);

  // ===== Auth =====
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // νόμισμα όπως πριν
  const currencySymbol = '€';

  // 1) Φόρτωσε token/user από localStorage όταν ανοίγει το app
  useEffect(() => {
    const t = localStorage.getItem('token');
    const u = localStorage.getItem('user');
    if (t) setToken(t);
    if (u) {
      try { setUser(JSON.parse(u)); } catch {}
    }
  }, []);

  // 2) Φέρε γιατρούς από API (όπως είχες)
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
  }, [token]); // αν αλλάξει το token, ξαναφορτώνει (πχ αν κάνεις login)

  // 3) Κλήση login προς backend -> αποθήκευση token/user
  //    Προσαρμόζεις το endpoint αν είναι διαφορετικό στο backend σου.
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

    // Περιμένουμε να επιστρέψει { token, user: {id, name, email, ...} }
    const data = await res.json();

    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    return data;
  };

  // 4) Logout -> καθάρισμα state & storage
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // 5) Wrapper γύρω από fetch που προσθέτει αυτόματα το Authorization header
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
