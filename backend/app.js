const express = require("express");
const cors = require("cors");
const notesRouter = require("./routes/notes");

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Routes
app.use("/api/notes", notesRouter);

module.exports = app;
