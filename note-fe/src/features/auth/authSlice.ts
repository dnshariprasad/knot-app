import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type {
  AuthState,
  SignUpRequest,
  SignInRequest,
  SignInResponse,
  VerifyEmailRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from "@/types";
import type { RootState } from "@/app/store";

// Rehydrate auth state from localStorage
const storedToken = localStorage.getItem("accessToken");
const storedUser = localStorage.getItem("user");

const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  accessToken: storedToken || null,
  loading: false,
  error: null,
  isAuthenticated: !!storedToken,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Sign up
    signUpRequested: (state, _action: PayloadAction<SignUpRequest>) => {
      state.loading = true;
      state.error = null;
      // Clear existing session when signing up a new user
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
    },
    signUpSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },
    signUpError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Verify email
    verifyEmailRequested: (
      state,
      _action: PayloadAction<VerifyEmailRequest>,
    ) => {
      state.loading = true;
      state.error = null;
    },
    verifyEmailSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },
    verifyEmailError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Sign in
    signInRequested: (state, _action: PayloadAction<SignInRequest>) => {
      state.loading = true;
      state.error = null;
    },
    signInSuccess: (state, action: PayloadAction<SignInResponse>) => {
      state.loading = false;
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.isAuthenticated = true;
      state.error = null;
      // Persist to localStorage
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    signInError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Forgot password
    forgotPasswordRequested: (
      state,
      _action: PayloadAction<ForgotPasswordRequest>,
    ) => {
      state.loading = true;
      state.error = null;
    },
    forgotPasswordSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },
    forgotPasswordError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Reset password
    resetPasswordRequested: (
      state,
      _action: PayloadAction<ResetPasswordRequest>,
    ) => {
      state.loading = true;
      state.error = null;
    },
    resetPasswordSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },
    resetPasswordError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Logout
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
    },

    // Refresh token
    refreshTokenRequested: (state) => {
      state.loading = true;
    },
    refreshTokenSuccess: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.accessToken = action.payload;
    },
    refreshTokenError: (state) => {
      state.loading = false;
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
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
  logout,
  refreshTokenRequested,
  refreshTokenSuccess,
  refreshTokenError,
  clearError,
} = authSlice.actions;

// Selectors
export const selectUser = (state: RootState) => state.auth.user;
export const selectAccessToken = (state: RootState) => state.auth.accessToken;
export const selectAuthLoading = (state: RootState) => state.auth.loading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;

export default authSlice.reducer;
