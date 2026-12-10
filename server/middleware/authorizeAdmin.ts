import { StatusCodes } from "http-status-codes";
import type { Request, Response, NextFunction } from "express";

import { sendError } from "../utils/apiResponse";

const authorizeAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return sendError(
      res,
      StatusCodes.UNAUTHORIZED,
      "Authentication required"
    );
  }

  if (req.user.role !== "Admin") {
    return sendError(
      res,
      StatusCodes.FORBIDDEN,
      "Admin access required"
    );
  }

  next();
};

export default authorizeAdmin;