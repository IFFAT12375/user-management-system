import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import authService from "../services/authService";
import { setAccessToken } from "../services/api";
import type { LoginCredentials, RegisterData, User } from "../types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<User>;
  register: (formData: RegisterData) => Promise<User>;
  logout: () => Promise<void>;
  updateCurrentUser: (updatedUser: Partial<User>) => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (credentials: LoginCredentials) => {
    const result = await authService.login(credentials);

    setAccessToken(result.accessToken);
    setUser(result.user);

    return result.user;
  };

  const register = async (formData: RegisterData) => {
    const result = await authService.register(formData);

    setAccessToken(result.accessToken);
    setUser(result.user);

    return result.user;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  };

  const updateCurrentUser = (updatedUser: Partial<User>) => {
    setUser((currentUser) =>
      currentUser
        ? {
            ...currentUser,
            id:
              updatedUser.id ??
              updatedUser._id ??
              currentUser.id ??
              currentUser._id,
            name: updatedUser.name ?? currentUser.name,
            email: updatedUser.email ?? currentUser.email,
            role: updatedUser.role ?? currentUser.role,
          }
        : currentUser
    );
  };

  const restoreSession = useCallback(async () => {
    try {
      const result = await authService.refresh();

      setAccessToken(result.accessToken);
      const profile = await authService.getMe();

      setUser(profile.user);
    } catch {
      setAccessToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
    updateCurrentUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
