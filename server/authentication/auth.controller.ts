import { StatusCodes } from "http-status-codes";
import type { RequestHandler } from "express";
import * as authService from "./auth.service";
import { sendSuccess, sendError } from "../utils/apiResponse";
import logger from "../utils/logger";
import {
  errorDetails,
  type LoginInput,
  type RegisterInput,
} from "../types";

const refreshCookieOptions = {
  httpOnly: true,
  // secure: process.env.NODE_ENV === "production",
  secure: false,
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const register: RequestHandler<Record<string, string>, unknown, RegisterInput> =
  async (req, res) => {
  try {
    const result = await authService.register(req.body);

    res.cookie(
      "refreshToken",
      result.refreshToken,
      refreshCookieOptions
    );

    logger.info(`User registered: ${result.user.email}`);

    return sendSuccess(
      res,
      StatusCodes.CREATED,
      "User registered successfully",
      {
        user: result.user,
        accessToken: result.accessToken,
      }
    );
  } catch (error) {
    logger.error("Registration failed", error);

    const details = errorDetails(error, StatusCodes.BAD_REQUEST);
    return sendError(res, details.statusCode, details.message);
  }
};

const login: RequestHandler<Record<string, string>, unknown, LoginInput> =
  async (req, res) => {
  try {
    const result = await authService.login(req.body);

    res.cookie(
      "refreshToken",
      result.refreshToken,
      refreshCookieOptions
    );

    logger.info(`User logged in: ${result.user.email}`);

    return sendSuccess(
      res,
      StatusCodes.OK,
      "Login successful",
      {
        user: result.user,
        accessToken: result.accessToken,
      }
    );
  } catch (error) {
    logger.error("Login failed", error);

    const details = errorDetails(error, StatusCodes.UNAUTHORIZED);
    return sendError(res, details.statusCode, details.message);
  }
};

const refresh: RequestHandler = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    const result =
      await authService.refreshAccessToken(refreshToken);

    return sendSuccess(
      res,
      StatusCodes.OK,
      "Access token refreshed successfully",
      result
    );
  } catch (error) {
    logger.error("Token refresh failed", error);

    const details = errorDetails(error, StatusCodes.UNAUTHORIZED);
    return sendError(res, details.statusCode, details.message);
  }
};

const logout: RequestHandler = async (req, res) => {
  try {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return sendSuccess(
      res,
      StatusCodes.OK,
      "Logout successful"
    );
  } catch (error) {
    logger.error("Logout failed", error);

    return sendError(
      res,
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Logout failed"
    );
  }
};

const getMe: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return sendError(
        res,
        StatusCodes.UNAUTHORIZED,
        "Authentication required"
      );
    }

    const user = await authService.getCurrentUser(
      req.user.userId
    );

    return sendSuccess(
      res,
      StatusCodes.OK,
      "Current user retrieved successfully",
      { user }
    );
  } catch (error) {
    const details = errorDetails(error, StatusCodes.INTERNAL_SERVER_ERROR);
    return sendError(
      res,
      details.statusCode,
      details.message
    );
  }
};

export {
  register,
  login,
  refresh,
  logout,
  getMe,
};