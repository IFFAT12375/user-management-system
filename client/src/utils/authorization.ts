import type { User, UserRole } from "../types";

export const hasRole = (
  user: User | null | undefined,
  role: UserRole
) => user?.role === role;

export const isAdmin = (user: User | null | undefined) =>
  hasRole(user, "Admin");
