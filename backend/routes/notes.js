const express = require("express");
const router = express.Router();
const noteController = require("../controllers/noteController");

router.get("/search",  noteController.searchNotes);
router.get("/",        noteController.getAllNotes);
router.get("/:id",     noteController.getNoteById);
router.post("/",       noteController.createNote);
router.put("/:id",     noteController.updateNote);
router.patch("/:id/pin", noteController.togglePin);
router.delete("/:id",  noteController.deleteNote);

module.exports = router;
