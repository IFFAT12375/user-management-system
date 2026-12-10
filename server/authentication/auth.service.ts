import { StatusCodes } from "http-status-codes";
import User, { type UserRecord } from "../user-management/user.model";
import { hashPassword, comparePassword } from "../utils/password";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt";
import { AppError, type AuthTokenPayload, type LoginInput, type PublicUser, type RegisterInput } from "../types";

const createTokens = (user: UserRecord) => {
  const payload = {
    userId: user._id.toString(),
    role: user.role,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  return {
    accessToken,
    refreshToken,
  };
};

const formatUser = (user: UserRecord): PublicUser => {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

const register = async ({ name, email, password }: RegisterInput) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new AppError("User with this email already exists", StatusCodes.CONFLICT);
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "User",
  });

  const tokens = createTokens(user);

  return {
    user: formatUser(user),
    ...tokens,
  };
};

const login = async ({ email, password }: LoginInput) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new AppError("Invalid email or password", StatusCodes.UNAUTHORIZED);
  }

  const passwordValid = await comparePassword(
    password,
    user.password
  );

  if (!passwordValid) {
    throw new AppError("Invalid email or password", StatusCodes.UNAUTHORIZED);
  }

  const tokens = createTokens(user);

  return {
    user: formatUser(user),
    ...tokens,
  };
};

const refreshAccessToken = async (refreshToken?: string) => {
  if (!refreshToken) {
    throw new AppError("Refresh token is required", StatusCodes.UNAUTHORIZED);
  }

  let decoded: AuthTokenPayload;

  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch {
    throw new AppError(
      "Invalid or expired refresh token",
      StatusCodes.UNAUTHORIZED
    );
  }

  const user = await User.findById(decoded.userId);

  if (!user) {
    throw new AppError("User no longer exists", StatusCodes.UNAUTHORIZED);
  }

  const accessToken = generateAccessToken({
    userId: user._id.toString(),
    role: user.role,
  });

  return {
    accessToken,
  };
};

const getCurrentUser = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", StatusCodes.NOT_FOUND);
  }

  return formatUser(user);
};

export {
  register,
  login,
  refreshAccessToken,
  getCurrentUser,
};