import type { Response } from "express";

const sendSuccess = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data: T | null = null
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  errors: unknown = null
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};

export {
  sendSuccess,
  sendError,
};