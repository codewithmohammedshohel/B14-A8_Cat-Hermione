export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function getJwtToken(user) {
  if (!user?.email) return null;
  const key = `hh_jwt_${user.email.toLowerCase()}`;
  const cached = typeof window !== "undefined" ? sessionStorage.getItem(key) : null;
  if (cached) return cached;

  const res = await fetch(`${API_BASE}/jwt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: user.email, name: user.name || "" }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (data.token && typeof window !== "undefined") {
    sessionStorage.setItem(key, data.token);
  }
  return data.token;
}

export async function fetchJson(url, options = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const error = new Error(data?.message || "Request failed");
      error.status = res.status;
      error.data = data;
      throw error;
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export async function apiFetch(path, options = {}, user = null) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };

  if (user?.email) {
    const token = await getJwtToken(user);
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return fetchJson(`${API_BASE}${path}`, { ...options, headers });
}

export function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function isUpcoming(dateStr) {
  if (!dateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(dateStr + "T00:00:00");
  return d >= today;
}
