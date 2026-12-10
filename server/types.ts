import type { StatusCodes } from "http-status-codes";

export type UserRole = "User" | "Admin";

export interface AuthTokenPayload {
  userId: string;
  role: UserRole;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
}

export interface PublicUser {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: UserRole;
}

export class AppError extends Error {
  constructor(
    message: string,
    readonly statusCode: StatusCodes
  ) {
    super(message);
    this.name = "AppError";
  }
}

export const errorDetails = (
  error: unknown,
  fallbackStatus: StatusCodes
): { statusCode: StatusCodes; message: string } => ({
  statusCode:
    error instanceof AppError ? error.statusCode : fallbackStatus,
  message: error instanceof Error ? error.message : "Unexpected error",
});
