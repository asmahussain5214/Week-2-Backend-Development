
const mongoose = require("mongoose");
const Note = require("../models/Note");

// Create Note
const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (
            typeof title !== "string" ||
            typeof content !== "string" ||
            !title.trim() ||
            !content.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid title and content"
            });
        }

        const note = await Note.create({
            title: title.trim(),
            content: content.trim(),
            user: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Note created successfully",
            data: note
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create note"
        });
    }
};

// Get All Notes of Logged-in User
const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: notes.length,
            data: notes
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch notes"
        });
    }
};

// Get Single Note
const getNoteById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID"
            });
        }

        const note = await Note.findOne({
            _id: id,
            user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: note
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch note"
        });
    }
};

// Update Note
const updateNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID"
            });
        }

        if (title === undefined && content === undefined) {
            return res.status(400).json({
                success: false,
                message: "Provide a title or content to update"
            });
        }

        const updates = {};

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Title cannot be empty"
                });
            }

            updates.title = title.trim();
        }

        if (content !== undefined) {
            if (typeof content !== "string" || !content.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Content cannot be empty"
                });
            }

            updates.content = content.trim();
        }

        const note = await Note.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
            data: note
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update note"
        });
    }
};

// Delete Note
const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID"
            });
        }

        const note = await Note.findOneAndDelete({
            _id: id,
            user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete note"
        });
    }
};

module.exports = {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
};
