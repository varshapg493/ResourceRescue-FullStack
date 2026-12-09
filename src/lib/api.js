const API_ROOT = import.meta.env.VITE_API_URL || "";

export function getToken() {
  return localStorage.getItem("rr_token");
}

export function getSavedUser() {
  try { return JSON.parse(localStorage.getItem("rr_user") || "null"); }
  catch { return null; }
}

export function saveSession(data) {
  localStorage.setItem("rr_token", data.token);
  localStorage.setItem("rr_user", JSON.stringify(data.user));
  window.dispatchEvent(new Event("rr-session-change"));
}

export function clearSession() {
  localStorage.removeItem("rr_token");
  localStorage.removeItem("rr_user");
  window.dispatchEvent(new Event("rr-session-change"));
}

export async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API_ROOT}/api${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) clearSession();
    throw new Error(data.message || "Request failed.");
  }
  return data;
}
