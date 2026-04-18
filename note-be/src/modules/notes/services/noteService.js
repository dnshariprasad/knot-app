import mongoose from "mongoose";
import { Note } from "../models/Note.js";
import {
  NotFoundError,
  ForbiddenError,
  ValidationError,
} from "../../../errors/AppError.js";

/**
 * Escapes special regex characters in a string to prevent ReDoS attacks.
 */
const escapeRegex = (str) => {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

/**
 * Validates that a string is a valid MongoDB ObjectId.
 */
const validateObjectId = (id, fieldName = "ID") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ValidationError(`Invalid ${fieldName}`);
  }
};

export const noteService = {
  // Create note
  async createNote(userId, noteData) {
    const {
      type,
      title,
      tags,
      body,
      url,
      coordinates,
      address,
      targetDate,
      referenceId,
    } = noteData;

    // Validate required fields by type
    if (!type || !["message", "link", "location", "date", "ids"].includes(type)) {
      throw new ValidationError("Invalid note type");
    }

    if (!title || title.trim().length === 0) {
      throw new ValidationError("Title is required");
    }

    if (type === "link" && (!url || url.trim().length === 0)) {
      throw new ValidationError("URL is required for link type notes");
    }

    if (type === "location" && !coordinates) {
      throw new ValidationError(
        "Coordinates are required for location type notes",
      );
    }

    if (type === "date" && !targetDate) {
      throw new ValidationError("Date is required for date type notes");
    }

    if (type === "ids" && (!referenceId || referenceId.trim().length === 0)) {
      throw new ValidationError("ID is required for ids type notes");
    }

    const note = new Note({
      userId,
      type,
      title: title.trim(),
      tags: tags
        ? tags.map((tag) => tag.toLowerCase().trim()).filter(Boolean)
        : [],
      body: body?.trim(),
      url: type === "link" ? url.trim() : undefined,
      coordinates: type === "location" ? coordinates : undefined,
      address: type === "location" ? address?.trim() : undefined,
      targetDate: type === "date" ? new Date(targetDate) : undefined,
      referenceId: type === "ids" ? referenceId.trim() : undefined,
    });

    await note.save();
    return note;
  },

  // Get user's notes with filtering and pagination
  async getNotes(userId, filters = {}, page = 1, limit = 20) {
    const { type, tag, isPinned, isArchived = false, search } = filters;

    // Clamp pagination values
    page = Math.max(1, page);
    limit = Math.min(Math.max(1, limit), 100);

    const query = { userId, isArchived };

    if (type) {
      query.type = type;
    }

    if (tag) {
      query.tags = tag.toLowerCase();
    }

    if (isPinned !== undefined) {
      query.isPinned = isPinned;
    }

    if (search) {
      const escapedSearch = escapeRegex(search);
      query.$or = [
        { title: { $regex: escapedSearch, $options: "i" } },
        { body: { $regex: escapedSearch, $options: "i" } },
        { tags: { $regex: escapedSearch, $options: "i" } },
        { url: { $regex: escapedSearch, $options: "i" } },
        { address: { $regex: escapedSearch, $options: "i" } },
        { referenceId: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const skip = (page - 1) * limit;
    const [notes, total] = await Promise.all([
      Note.find(query)
        .sort({ isPinned: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Note.countDocuments(query),
    ]);

    return {
      data: notes,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  },

  // Get single note
  async getNote(userId, noteId) {
    validateObjectId(noteId, "note ID");

    const note = await Note.findById(noteId);

    if (!note) {
      throw new NotFoundError("Note not found");
    }

    if (note.userId.toString() !== userId.toString()) {
      throw new ForbiddenError("Not authorized to access this note");
    }

    return note;
  },

  // Update note
  async updateNote(userId, noteId, updateData) {
    validateObjectId(noteId, "note ID");

    const note = await Note.findById(noteId);

    if (!note) {
      throw new NotFoundError("Note not found");
    }

    if (note.userId.toString() !== userId.toString()) {
      throw new ForbiddenError("Not authorized to update this note");
    }

    // Update allowed fields
    const allowedFields = [
      "title",
      "tags",
      "body",
      "url",
      "coordinates",
      "address",
      "targetDate",
      "referenceId",
      "isPinned",
      "isArchived",
    ];

    allowedFields.forEach((field) => {
      if (updateData[field] !== undefined) {
        if (field === "tags") {
          note[field] = updateData[field]
            .map((tag) => tag.toLowerCase().trim())
            .filter(Boolean);
        } else if (field === "title") {
          note[field] = updateData[field].trim();
        } else if (
          field === "body" ||
          field === "url" ||
          field === "address" ||
          field === "referenceId"
        ) {
          note[field] = updateData[field]?.trim();
        } else {
          note[field] = updateData[field];
        }
      }
    });

    await note.save();
    return note;
  },

  // Delete note
  async deleteNote(userId, noteId) {
    validateObjectId(noteId, "note ID");

    const note = await Note.findById(noteId);

    if (!note) {
      throw new NotFoundError("Note not found");
    }

    if (note.userId.toString() !== userId.toString()) {
      throw new ForbiddenError("Not authorized to delete this note");
    }

    await Note.deleteOne({ _id: noteId });
    return { message: "Note deleted successfully" };
  },

  // Archive note
  async archiveNote(userId, noteId) {
    return this.updateNote(userId, noteId, { isArchived: true });
  },

  // Toggle pin
  async togglePin(userId, noteId) {
    validateObjectId(noteId, "note ID");

    const note = await Note.findById(noteId);

    if (!note) {
      throw new NotFoundError("Note not found");
    }

    if (note.userId.toString() !== userId.toString()) {
      throw new ForbiddenError("Not authorized to modify this note");
    }

    note.isPinned = !note.isPinned;
    await note.save();
    return note;
  },
};
