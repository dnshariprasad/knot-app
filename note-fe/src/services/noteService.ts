import api from "./api";
import type { CreateNoteRequest, UpdateNoteRequest, Note } from "@/types";

export interface GetNotesParams {
  type?: string;
  tag?: string;
  isPinned?: boolean;
  isArchived?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface NotesResponse {
  data: Note[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export const noteService = {
  async createNote(data: CreateNoteRequest): Promise<Note> {
    const response = await api.post("/notes", data);
    return response.data;
  },

  async getNotes(params?: GetNotesParams): Promise<NotesResponse> {
    const response = await api.get("/notes", { params });
    return response.data;
  },

  async getNote(id: string): Promise<Note> {
    const response = await api.get(`/notes/${id}`);
    return response.data;
  },

  async updateNote(id: string, data: UpdateNoteRequest): Promise<Note> {
    const response = await api.put(`/notes/${id}`, data);
    return response.data;
  },

  async deleteNote(id: string) {
    const response = await api.delete(`/notes/${id}`);
    return response.data;
  },

  async archiveNote(id: string): Promise<Note> {
    const response = await api.post(`/notes/${id}/archive`);
    return response.data;
  },

  async togglePin(id: string): Promise<Note> {
    const response = await api.post(`/notes/${id}/pin`);
    return response.data;
  },
};
