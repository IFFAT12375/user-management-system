import api from "./api";
import type {
  ApiResponse,
  AuthResult,
  LoginCredentials,
  RegisterData,
  User,
} from "../types";

const authService = {
  register: async (formData: RegisterData) => {
    const response = await api.post<ApiResponse<AuthResult>>(
      "/auth/register",
      formData
    );
    return response.data.data;
  },

  login: async (credentials: LoginCredentials) => {
    const response = await api.post<ApiResponse<AuthResult>>(
      "/auth/login",
      credentials
    );
    return response.data.data;
  },

  refresh: async () => {
    const response = await api.post<ApiResponse<{ accessToken: string }>>(
      "/auth/refresh"
    );
    return response.data.data;
  },

  logout: async () => {
    const response = await api.post<ApiResponse<null>>("/auth/logout");
    return response.data;
  },

  getMe: async () => {
    const response = await api.get<ApiResponse<{ user: User }>>("/auth/me");
    return response.data.data;
  },
};

export default authService;