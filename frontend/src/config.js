// config.js

// Το API_BASE δείχνει στα endpoints του backend
export const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

// Το STATIC_BASE δείχνει στο root του backend (static assets)
export const STATIC_BASE = "http://localhost:8080";

export const API = {
  doctors: `${API_BASE}/doctors`,                               // JSON doctors
  doctorImgById: (id) => `${STATIC_BASE}/doctors/doc${id}.png`, // Εικόνες γιατρών
  login: `${API_BASE}/auth/login`,
  appointments: `${API_BASE}/appointments`,
  bookedSlots: (doctorId, start, end) =>
    `${API_BASE}/appointments/doctor/${doctorId}?start=${start}&end=${end}`,
};
