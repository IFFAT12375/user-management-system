import jwt from "jsonwebtoken";
import type { AuthTokenPayload } from "../types";

const getSecret = (key: string): string => {
  const secret = process.env[key];
  if (!secret) {
    throw new Error(`${key} is required`);
  }
  return secret;
};

const getExpiration = (key: string, fallback: string) =>
  (process.env[key] || fallback) as jwt.SignOptions["expiresIn"];

const generateAccessToken = (payload: AuthTokenPayload): string => {
  return jwt.sign(
    payload,
    getSecret("JWT_ACCESS_SECRET"),
    {
      expiresIn: getExpiration("JWT_ACCESS_EXPIRES_IN", "15m"),
    }
  );
};

const generateRefreshToken = (payload: AuthTokenPayload): string => {
  return jwt.sign(
    payload,
    getSecret("JWT_REFRESH_SECRET"),
    {
      expiresIn: getExpiration("JWT_REFRESH_EXPIRES_IN", "7d"),
    }
  );
};

const verifyToken = (token: string, secret: string): AuthTokenPayload => {
  const decoded = jwt.verify(token, secret);
  if (
    typeof decoded === "string" ||
    typeof decoded.userId !== "string" ||
    (decoded.role !== "User" && decoded.role !== "Admin")
  ) {
    throw new Error("Invalid token payload");
  }

  return { userId: decoded.userId, role: decoded.role };
};

const verifyAccessToken = (token: string): AuthTokenPayload => {
  return verifyToken(token, getSecret("JWT_ACCESS_SECRET"));
};

const verifyRefreshToken = (token: string): AuthTokenPayload => {
  return verifyToken(token, getSecret("JWT_REFRESH_SECRET"));
};

export {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};