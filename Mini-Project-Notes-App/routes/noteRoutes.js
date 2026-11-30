
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

// All routes below require authentication
router.use(protect);

// Create Note
router.post("/", createNote);

// Get All Notes
router.get("/", getNotes);

// Get Single Note
router.get("/:id", getNoteById);

// Update Note
router.put("/:id", updateNote);

// Delete Note
router.delete("/:id", deleteNote);

module.exports = router;
