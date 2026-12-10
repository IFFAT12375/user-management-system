
import api from "./api";
import type {
  ApiResponse,
  UserFormData,
  UserRecord,
  UserUpdateData,
} from "../types";

const userService = {
  getAll: async () => {
    const response = await api.get<ApiResponse<UserRecord[]>>("/users");
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await api.get<ApiResponse<UserRecord>>(`/users/${id}`);
    return response.data.data;
  },

  create: async (userData: UserFormData & { password: string }) => {
    const response = await api.post<ApiResponse<UserRecord>>("/users", userData);
    return response.data.data;
  },

  update: async (id: string, userData: UserUpdateData) => {
    const response = await api.patch<ApiResponse<UserRecord>>(
      `/users/${id}`,
      userData
    );
    return response.data.data;
  },

  remove: async (id: string) => {
    const response = await api.delete<ApiResponse<UserRecord>>(`/users/${id}`);
    return response.data;
  },
};

export default userService;