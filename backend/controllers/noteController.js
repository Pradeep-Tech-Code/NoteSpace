const Note = require("../models/Note");

// Helper — build search filter from query string
function getSearchFilter(query) {
  const q = (query.q || "").trim();
  return q
    ? { $or: [{ title: new RegExp(q, "i") }, { content: new RegExp(q, "i") }] }
    : {};
}

// GET /api/notes
exports.getAllNotes = async (req, res) => {
  const notes = await Note.find({}).sort({ pinned: -1, updatedAt: -1 });
  res.json(notes);
};

// GET /api/notes/search?q=...
exports.searchNotes = async (req, res) => {
  const filter = getSearchFilter(req.query);
  const notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1 });
  res.json(notes);
};

// GET /api/notes/:id
exports.getNoteById = async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found." });
  res.json(note);
};

// POST /api/notes
exports.createNote = async (req, res) => {
  const { title, content } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ error: "Title is required." });
  if (!content || !content.trim()) return res.status(400).json({ error: "Content is required." });

  const note = await Note.create({ title, content });
  res.status(201).json(note);
};

// PUT /api/notes/:id
exports.updateNote = async (req, res) => {
  const { title, content } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ error: "Title is required." });
  if (!content || !content.trim()) return res.status(400).json({ error: "Content is required." });

  const note = await Note.findByIdAndUpdate(
    req.params.id,
    { title, content },
    { new: true, runValidators: true }
  );
  if (!note) return res.status(404).json({ error: "Note not found." });
  res.json(note);
};

// PATCH /api/notes/:id/pin
exports.togglePin = async (req, res) => {
  const existing = await Note.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: "Note not found." });

  const note = await Note.findByIdAndUpdate(
    req.params.id,
    { pinned: !existing.pinned },
    { new: true }
  );
  res.json(note);
};

// DELETE /api/notes/:id
exports.deleteNote = async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found." });
  res.json({ message: "Note deleted successfully." });
};
