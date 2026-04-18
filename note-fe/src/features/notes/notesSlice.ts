import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { NotesState, Note, CreateNoteRequest, UpdateNoteRequest } from "@/types";
import type { RootState } from "@/app/store";

const initialState: NotesState = {
  notes: [],
  selectedNote: null,
  loading: false,
  error: null,
  filters: {},
  pagination: {
    current: 1,
    total: 0,
    pages: 0,
    limit: 20,
  },
};

export const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    // Fetch notes
    fetchNotesRequested: (state, action: PayloadAction<any>) => {
      state.loading = true;
      state.error = null;
      state.filters = action.payload;
    },
    fetchNotesSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.notes = action.payload.data;
      state.pagination = action.payload.pagination;
      state.error = null;
    },
    fetchNotesError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create note
    createNoteRequested: (state, _action: PayloadAction<CreateNoteRequest>) => {
      state.loading = true;
      state.error = null;
    },
    createNoteSuccess: (state, action: PayloadAction<Note>) => {
      state.loading = false;
      state.notes.unshift(action.payload);
      state.error = null;
    },
    createNoteError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update note
    updateNoteRequested: (state, _action: PayloadAction<{ id: string; data: UpdateNoteRequest }>) => {
      state.loading = true;
      state.error = null;
    },
    updateNoteSuccess: (state, action: PayloadAction<Note>) => {
      state.loading = false;
      const index = state.notes.findIndex((n) => n._id === action.payload._id);
      if (index !== -1) {
        state.notes[index] = action.payload;
      }
      state.error = null;
    },
    updateNoteError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Delete note
    deleteNoteRequested: (state, _action: PayloadAction<string>) => {
      state.loading = true;
      state.error = null;
    },
    deleteNoteSuccess: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.notes = state.notes.filter((n) => n._id !== action.payload);
      state.error = null;
    },
    deleteNoteError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Archive note
    archiveNoteRequested: (state, _action: PayloadAction<string>) => {
      state.loading = true;
      state.error = null;
    },
    archiveNoteSuccess: (state, action: PayloadAction<Note>) => {
      state.loading = false;
      const index = state.notes.findIndex((n) => n._id === action.payload._id);
      if (index !== -1) {
        state.notes[index] = action.payload;
      }
      state.error = null;
    },
    archiveNoteError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Toggle pin
    togglePinRequested: (state, _action: PayloadAction<string>) => {
      state.loading = true;
      state.error = null;
    },
    togglePinSuccess: (state, action: PayloadAction<Note>) => {
      state.loading = false;
      const index = state.notes.findIndex((n) => n._id === action.payload._id);
      if (index !== -1) {
        state.notes[index] = action.payload;
      }
      state.error = null;
    },
    togglePinError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchNotesRequested,
  fetchNotesSuccess,
  fetchNotesError,
  createNoteRequested,
  createNoteSuccess,
  createNoteError,
  updateNoteRequested,
  updateNoteSuccess,
  updateNoteError,
  deleteNoteRequested,
  deleteNoteSuccess,
  deleteNoteError,
  archiveNoteRequested,
  archiveNoteSuccess,
  archiveNoteError,
  togglePinRequested,
  togglePinSuccess,
  togglePinError,
  clearError,
} = notesSlice.actions;

// Selectors
export const selectNotes = (state: RootState) => state.notes.notes;
export const selectNotesLoading = (state: RootState) => state.notes.loading;
export const selectNotesError = (state: RootState) => state.notes.error;
export const selectNotesPagination = (state: RootState) =>
  state.notes.pagination;
export const selectNotesFilters = (state: RootState) => state.notes.filters;

export default notesSlice.reducer;
