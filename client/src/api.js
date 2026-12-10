const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export function setToken(token) {
  if (token) localStorage.setItem("bugs_token", token);
  else localStorage.removeItem("bugs_token");
}
export async function request(path, options = {}) {
  const token = localStorage.getItem("bugs_token");
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}
