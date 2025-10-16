import axios from "axios";

/**
 * Determines the base API URL dynamically.
 * - Uses `VITE_API_URL` if defined (deployment)
 * - Falls back to `http://localhost:8000` for local dev
 */
const BASE_URL =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:8000"
    : `http://${window.location.hostname}:8000`);

// Axios instance with base URL
const api = axios.create({
  baseURL: BASE_URL,
});

/**
 * Request interceptor to attach Bearer token if present.
 */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/**
 * Logs a user in and returns an access token.
 */
export async function login(username, password) {
  // /login expects form-data (OAuth2PasswordRequestForm)
  const params = new URLSearchParams();
  params.append("username", username);
  params.append("password", password);
  return api.post("/login", params, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
}

/**
 * Fetches all estimates from the API, optionally filtered by status.
 */
export async function fetchEstimates(status) {
  const params = {};
  if (status) params.status = status;
  const { data } = await api.get("/estimates", { params });
  return data;
}

/**
 * Creates a new estimate record.
 */
export async function createEstimate(payload) {
  const { data } = await api.post("/estimates", payload);
  return data;
}

/**
 * Updates the status of an existing estimate.
 */
export async function updateEstimateStatus(id, status) {
  const { data } = await api.put(`/estimates/${id}`, null, { params: { status } });
  return data;
}
