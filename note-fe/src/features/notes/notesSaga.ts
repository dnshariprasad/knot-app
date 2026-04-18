import { call, put, takeLatest } from "redux-saga/effects";
import { noteService } from "@/services/noteService";
import {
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
} from "./notesSlice";

function* fetchNotesSaga(action: ReturnType<typeof fetchNotesRequested>) {
  try {
    const response = yield call(noteService.getNotes, action.payload);
    yield put(fetchNotesSuccess(response));
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Failed to fetch notes";
    yield put(fetchNotesError(message));
  }
}

function* createNoteSaga(
  action: ReturnType<typeof createNoteRequested> & { payload: any },
) {
  try {
    const response = yield call(noteService.createNote, action.payload);
    yield put(createNoteSuccess(response));
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Failed to create note";
    yield put(createNoteError(message));
  }
}

function* updateNoteSaga(
  action: ReturnType<typeof updateNoteRequested> & { payload: any },
) {
  try {
    const { id, data } = action.payload;
    const response = yield call(noteService.updateNote, id, data);
    yield put(updateNoteSuccess(response));
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Failed to update note";
    yield put(updateNoteError(message));
  }
}

function* deleteNoteSaga(
  action: ReturnType<typeof deleteNoteRequested> & { payload: string },
) {
  try {
    yield call(noteService.deleteNote, action.payload);
    yield put(deleteNoteSuccess(action.payload));
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Failed to delete note";
    yield put(deleteNoteError(message));
  }
}

function* archiveNoteSaga(
  action: ReturnType<typeof archiveNoteRequested> & { payload: string },
) {
  try {
    const response = yield call(noteService.archiveNote, action.payload);
    yield put(archiveNoteSuccess(response));
  } catch (error: any) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to archive note";
    yield put(archiveNoteError(message));
  }
}

function* togglePinSaga(
  action: ReturnType<typeof togglePinRequested> & { payload: string },
) {
  try {
    const response = yield call(noteService.togglePin, action.payload);
    yield put(togglePinSuccess(response));
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Failed to toggle pin";
    yield put(togglePinError(message));
  }
}

export function* notesSaga() {
  yield takeLatest(fetchNotesRequested.type, fetchNotesSaga);
  yield takeLatest(createNoteRequested.type, createNoteSaga);
  yield takeLatest(updateNoteRequested.type, updateNoteSaga);
  yield takeLatest(deleteNoteRequested.type, deleteNoteSaga);
  yield takeLatest(archiveNoteRequested.type, archiveNoteSaga);
  yield takeLatest(togglePinRequested.type, togglePinSaga);
}
