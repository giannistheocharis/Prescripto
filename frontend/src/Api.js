export const API_BASE = 'http://localhost:8080/api';

export const API = {
  doctors: `${API_BASE}/doctors`,
  doctorImgById: (id) => `${static_base}/doctors/${id}.jpg`,
  login: `${API_BASE}/auth/login`,
  appointments: `${API_BASE}/appointments`,
  bookedSlots: (doctorId, start, end) =>
    `${API_BASE}/appointments/doctor/${doctorId}?start=${start}&end=${end}`,
};

export const registerApi = (name, email, password) =>
  apiFetch('/auth/register', {
    method: 'POST',
    body: { name, email, password },
  });




// Generic helper με αυτόματο Authorization
export const apiFetch = async (path, { method = 'GET', body, token } = {}) => {
  const headers = { 'Content-Type': 'application/json' };

  // Αν δεν δώσω token, πάρε το από το localStorage
  const jwt = token || localStorage.getItem("token");
  if (jwt) headers.Authorization = `Bearer ${jwt}`;

  const url = path.startsWith('http')
    ? path
    : `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  }); 

  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(txt || `HTTP ${res.status}`);
  }

  try { return await res.json(); } catch { return {}; }
};


// ---- High level helpers ----
export const loginApi = (email, password) =>
  apiFetch('/auth/login', { method: 'POST', body: { email, password } });

export const getDoctors = async () => {
  const r = await fetch(API.doctors);
  if (!r.ok) throw new Error(`Failed to load doctors (${r.status})`);
  return r.json();
};

export const getBookedSlots = (doctorId, start, end) =>
  fetch(API.bookedSlots(doctorId, start, end)).then((r) => {
    if (!r.ok) throw new Error('Failed to load booked slots');
    return r.json();
  });

export const bookAppointment = (payload) => {
  const token = localStorage.getItem("token");
  return apiFetch('/appointments', { method: 'POST', body: payload, token });
};

export const getAppointments = () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error('User not authenticated');
  return apiFetch('/appointments', { token });
};

export const getAllAppointments = () =>{
  return apiFetch('/appointments');
};

export const deleteAppointment = (id) => {
  const token = localStorage.getItem("token");
  return apiFetch(`/appointments/${id}`, { method: 'DELETE', token });
};
