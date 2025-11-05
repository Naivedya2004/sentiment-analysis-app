const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export async function predictSentiment(text) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ text })
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.error || `HTTP ${res.status}`);
  }
  return res.json();
}
