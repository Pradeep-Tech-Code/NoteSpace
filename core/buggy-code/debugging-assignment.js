const express = require("express");
const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Amit", email: "amit@test.com" },
  { id: 2, name: "Riya", email: "riya@test.com" },
];

const notes = [
  { id: 1, title: "Note 1", content: "Content 1", userId: 1 },
  { id: 2, title: "Note 2", content: "Content 2", userId: 2 },
];

// BUG 1: `userList` was used instead of the declared variable `allUsers`.
app.get("/users", (req, res) => {
  const allUsers = users;
  res.send(allUsers); // fixed: was `res.send(userList)`
});

// BUG 2: `req.params.id` is a string, but user ids are numbers → strict equality fails.
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id); // fixed: parse to Number
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).send({ error: "User not found" });
  res.send(user);
});

// BUG 3: Function returns nothing — added `return`.
function getUserById(id) {
  const user = users.find((u) => u.id === id);
  return user; // fixed: was missing return
}

// BUG 4: `notes.lenght` is a typo — should be `notes.length`.
app.get("/notes/count", (req, res) => {
  const total = notes.length; // fixed: was `.lenght`
  res.send({ total });
});

// BUG 5: `fetchExternalData()` is called without `await` and the function does not exist.
//        Added a stub and proper async/await.
async function fetchExternalData() {
  // stub — in real usage this would be a real HTTP call
  return { source: "external", data: [] };
}

app.get("/external-data", async (req, res) => {
  const data = await fetchExternalData(); // fixed: was missing `await`
  res.send(data);
});

// BUG 6: `if (notes = [])` uses assignment instead of comparison.
//        Changed to `notes.length === 0`.
app.get("/notes", (req, res) => {
  if (notes.length === 0) { // fixed: was `notes = []`
    console.log("No notes found");
  }
  res.send(notes);
});

// BUG 7: `generateNoteId` is referenced without calling it — missing `()`.
function generateNoteId() {
  return Math.floor(Math.random() * 1000); // also fixed: Math.random()*1000 can produce floats
}

// BUG 8: `newId` must be recalculated per request, not once at module load.
app.post("/notes", (req, res) => {
  const { title, content, userId } = req.body;

  // BUG 9: `!title && !content` should be `!title || !content` to catch either missing field.
  if (!title || !content) { // fixed: was `&&`
    return res.status(400).send({ error: "Invalid input" }); // fixed: proper status + JSON
  }

  const newNote = {
    id: generateNoteId(), // fixed: was `newId` (reference, not call)
    title,
    content,
    userId,
  };

  notes.push(newNote);
  res.status(201).send(newNote); // fixed: 201 Created
});

// BUG 10: `req.params.id` is a string; note ids are numbers → findIndex always returns -1.
//         Added guard when note is not found (noteIndex === -1).
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id); // fixed: parse to Number
  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex === -1) { // fixed: guard missing
    return res.status(404).send({ error: "Note not found" });
  }

  notes.splice(noteIndex, 1);
  res.send({ message: "Note deleted" });
});

// BUG 11: `username` is undefined — the variable from req.body is `name`.
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id); // also parse to Number for consistency
  const { name } = req.body;

  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).send({ error: "User not found" });

  user.name = name; // fixed: was `username` (undefined variable)
  res.send(user);
});

// BUG 12: `n.userId = userId` is an assignment inside filter — should be `===`.
app.get("/user-notes/:userId", (req, res) => {
  const userId = Number(req.params.userId); // parse to Number
  const userNotes = notes.filter((n) => n.userId === userId); // fixed: was `=`
  res.send(userNotes);
});

// BUG 13: `||` should be `&&` — both email AND password must match.
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@test.com" && password === "123456") { // fixed: was `||`
    res.send({ message: "Login successful" });
  } else {
    res.status(401).send({ message: "Invalid credentials" }); // fixed: proper 401 status
  }
});

// BUG 14: `users.filter` returns an array, not a single user — use `find` instead.
//         Accessing `.name` on an array returns undefined.
app.get("/profile/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id); // fixed: was `.filter`
  if (!user) return res.status(404).send({ error: "User not found" });
  res.send({ name: user.name }); // fixed: wrap in object, was `res.send(user.name)` (plain string)
});

// BUG 15: `a + b` performs string concatenation when values come from JSON as strings.
//         Parse both to numbers first.
app.post("/sum", (req, res) => {
  const a = Number(req.body.a); // fixed: ensure numeric
  const b = Number(req.body.b); // fixed: ensure numeric
  const total = a + b;
  res.send({ total });
});

// BUG 16: `app.listen` message says port 5000 but server listens on 3000.
//         Use a variable so they always match.
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`); // fixed: was hard-coded "5000"
});
