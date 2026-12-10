import { StatusCodes } from "http-status-codes";
import type { Request, Response, NextFunction } from "express";

import { verifyAccessToken } from "../utils/jwt";

import { sendError } from "../utils/apiResponse";

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return sendError(
        res,
        StatusCodes.UNAUTHORIZED,
        "Access token is required"
      );
    }

    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
      return sendError(
        res,
        StatusCodes.UNAUTHORIZED,
        "Invalid authorization format"
      );
    }

    const decoded = verifyAccessToken(token);

    req.user = decoded;

    next();
  } catch (error) {
    return sendError(
      res,
      StatusCodes.UNAUTHORIZED,
      "Invalid or expired access token"
    );
  }
};

export default authenticate;