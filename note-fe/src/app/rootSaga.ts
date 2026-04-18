import { fork } from "redux-saga/effects";
import { authSaga } from "@/features/auth/authSaga";
import { notesSaga } from "@/features/notes/notesSaga";

export function* rootSaga() {
  yield fork(authSaga);
  yield fork(notesSaga);
}
