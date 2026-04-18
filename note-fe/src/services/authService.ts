import api from "./api";
import type {
  SignUpRequest,
  SignInRequest,
  SignInResponse,
  VerifyEmailRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from "@/types";

export const authService = {
  async signUp(data: SignUpRequest) {
    const response = await api.post("/auth/signup", data);
    return response.data;
  },

  async verifyEmail(data: VerifyEmailRequest) {
    const response = await api.get("/auth/verify-email", {
      params: data,
    });
    return response.data;
  },

  async signIn(data: SignInRequest): Promise<SignInResponse> {
    const response = await api.post("/auth/signin", data);
    return response.data;
  },

  async forgotPassword(data: ForgotPasswordRequest) {
    const response = await api.post("/auth/forgot-password", data);
    return response.data;
  },

  async resetPassword(data: ResetPasswordRequest) {
    const response = await api.post("/auth/reset-password", data);
    return response.data;
  },

  async refreshToken() {
    const response = await api.post("/auth/refresh-token");
    return response.data;
  },

  async logout() {
    const response = await api.post("/auth/logout");
    return response.data;
  },
};
