import { call, put, takeLatest } from "redux-saga/effects";
import { authService } from "@/services/authService";
import {
  signUpRequested,
  signUpSuccess,
  signUpError,
  verifyEmailRequested,
  verifyEmailSuccess,
  verifyEmailError,
  signInRequested,
  signInSuccess,
  signInError,
  forgotPasswordRequested,
  forgotPasswordSuccess,
  forgotPasswordError,
  resetPasswordRequested,
  resetPasswordSuccess,
  resetPasswordError,
} from "./authSlice";
import type {
  SignUpRequest,
  VerifyEmailRequest,
  SignInRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from "@/types";

function* signUpSaga(action: ReturnType<typeof signUpRequested>) {
  try {
    yield call(authService.signUp, action.payload as SignUpRequest);
    yield put(signUpSuccess());
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Sign up failed";
    yield put(signUpError(message));
  }
}

function* verifyEmailSaga(
  action: ReturnType<typeof verifyEmailRequested> & {
    payload: VerifyEmailRequest;
  },
) {
  try {
    yield call(authService.verifyEmail, action.payload);
    yield put(verifyEmailSuccess());
  } catch (error: any) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Email verification failed";
    yield put(verifyEmailError(message));
  }
}

function* signInSaga(
  action: ReturnType<typeof signInRequested> & { payload: SignInRequest },
) {
  try {
    const response = yield call(authService.signIn, action.payload);
    localStorage.setItem("accessToken", response.accessToken);
    yield put(
      signInSuccess({ user: response.user, accessToken: response.accessToken }),
    );
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Sign in failed";
    yield put(signInError(message));
  }
}

function* forgotPasswordSaga(
  action: ReturnType<typeof forgotPasswordRequested> & {
    payload: ForgotPasswordRequest;
  },
) {
  try {
    yield call(authService.forgotPassword, action.payload);
    yield put(forgotPasswordSuccess());
  } catch (error: any) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to send reset email";
    yield put(forgotPasswordError(message));
  }
}

function* resetPasswordSaga(
  action: ReturnType<typeof resetPasswordRequested> & {
    payload: ResetPasswordRequest;
  },
) {
  try {
    yield call(authService.resetPassword, action.payload);
    yield put(resetPasswordSuccess());
  } catch (error: any) {
    const message =
      error.response?.data?.message || error.message || "Password reset failed";
    yield put(resetPasswordError(message));
  }
}

export function* authSaga() {
  yield takeLatest(signUpRequested.type, signUpSaga);
  yield takeLatest(verifyEmailRequested.type, verifyEmailSaga);
  yield takeLatest(signInRequested.type, signInSaga);
  yield takeLatest(forgotPasswordRequested.type, forgotPasswordSaga);
  yield takeLatest(resetPasswordRequested.type, resetPasswordSaga);
}
