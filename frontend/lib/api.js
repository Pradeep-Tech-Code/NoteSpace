const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  let body;
  try { body = await res.json(); } catch { body = {}; }

  if (!res.ok) {
    throw new Error(body?.error || `Request failed with status ${res.status}`);
  }
  return body;
}

// ── Notes API ──────────────────────────────────────────────────────────────────

/**
 * Fetch all notes.
 * Returns an array of notes.
 */
export async function getAllNotes() {
  return request(`/api/notes`);
}

/**
 * Search notes by query.
 * Returns an array of notes.
 */
export async function searchNotes(q) {
  if (!q || !q.trim()) return getAllNotes();
  return request(`/api/notes/search?q=${encodeURIComponent(q.trim())}`);
}

export async function getNoteById(id) {
  return request(`/api/notes/${id}`);
}

export async function createNote(data) {
  return request("/api/notes", { method: "POST", body: JSON.stringify(data) });
}

export async function updateNote(id, data) {
  return request(`/api/notes/${id}`, { method: "PUT", body: JSON.stringify(data) });
}

export async function togglePin(id) {
  return request(`/api/notes/${id}/pin`, { method: "PATCH" });
}

export async function deleteNote(id) {
  return request(`/api/notes/${id}`, { method: "DELETE" });
}
