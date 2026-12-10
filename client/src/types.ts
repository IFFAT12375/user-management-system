export type UserRole = "User" | "Admin";

export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface UserRecord extends User {
  _id: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
}

export interface UserFormData {
  name: string;
  email: string;
  password?: string;
}

export type UserUpdateData = Pick<User, "name" | "email">;

export interface AuthResult {
  user: User;
  accessToken: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
