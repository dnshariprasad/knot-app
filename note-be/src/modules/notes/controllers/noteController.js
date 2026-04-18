import { noteService } from "../services/noteService.js";
import { ValidationError } from "../../../errors/AppError.js";

export const noteController = {
  async createNote(req, res, next) {
    try {
      const userId = req.userId;
      const result = await noteService.createNote(userId, req.body);
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  },

  async getNotes(req, res, next) {
    try {
      const userId = req.userId;
      const {
        type,
        tag,
        isPinned,
        isArchived,
        search,
        page = 1,
        limit = 20,
      } = req.query;

      const filters = {
        ...(type && { type }),
        ...(tag && { tag }),
        ...(isPinned !== undefined && { isPinned: isPinned === "true" }),
        ...(isArchived !== undefined && { isArchived: isArchived === "true" }),
        ...(search && { search }),
      };

      const result = await noteService.getNotes(
        userId,
        filters,
        parseInt(page),
        parseInt(limit),
      );
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },

  async getNote(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.userId;
      const note = await noteService.getNote(userId, id);
      res.status(200).json(note);
    } catch (err) {
      next(err);
    }
  },

  async updateNote(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.userId;
      const note = await noteService.updateNote(userId, id, req.body);
      res.status(200).json(note);
    } catch (err) {
      next(err);
    }
  },

  async deleteNote(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.userId;
      const result = await noteService.deleteNote(userId, id);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },

  async archiveNote(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.userId;
      const note = await noteService.archiveNote(userId, id);
      res.status(200).json(note);
    } catch (err) {
      next(err);
    }
  },

  async togglePin(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.userId;
      const note = await noteService.togglePin(userId, id);
      res.status(200).json(note);
    } catch (err) {
      next(err);
    }
  },
};
