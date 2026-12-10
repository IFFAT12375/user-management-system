import { StatusCodes } from "http-status-codes";
import type { RequestHandler } from "express";
import * as userService from "./user.service";
import { sendSuccess, sendError } from "../utils/apiResponse";
import logger from "../utils/logger";
import {
  errorDetails,
  type RegisterInput,
  type UpdateUserInput,
} from "../types";

const createUser: RequestHandler<Record<string, string>, unknown, RegisterInput> =
  async (req, res) => {
  try {
    const user = await userService.createUser(req.body);

    logger.info(`User created: ${user.email}`);

    return sendSuccess(
      res,
      StatusCodes.CREATED,
      "User created successfully",
      user
    );
  } catch (error) {
    logger.error("Failed to create user", error);

    const details = errorDetails(error, StatusCodes.BAD_REQUEST);
    return sendError(res, details.statusCode, details.message);
  }
};

const getUsers: RequestHandler = async (req, res) => {
  try {
    const users = await userService.getUsers();

    return sendSuccess(
      res,
      StatusCodes.OK,
      "Users fetched successfully",
      users
    );
  } catch (error) {
    logger.error("Failed to fetch users", error);

    const details = errorDetails(
      error,
      StatusCodes.INTERNAL_SERVER_ERROR
    );
    return sendError(res, details.statusCode, details.message);
  }
};

const getUserById: RequestHandler<{ id: string }> = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);

    return sendSuccess(
      res,
      StatusCodes.OK,
      "User fetched successfully",
      user
    );
  } catch (error) {
    logger.error("Failed to fetch user", error);

    const details = errorDetails(error, StatusCodes.NOT_FOUND);
    return sendError(res, details.statusCode, details.message);
  }
};

const updateUser: RequestHandler<{ id: string }, unknown, UpdateUserInput> =
  async (req, res) => {
  try {
    const user = await userService.updateUser(
      req.params.id,
      req.body
    );

    logger.info(`User updated: ${user.email}`);

    return sendSuccess(
      res,
      StatusCodes.OK,
      "User updated successfully",
      user
    );
  } catch (error) {
    logger.error("Failed to update user", error);

    const details = errorDetails(error, StatusCodes.BAD_REQUEST);
    return sendError(res, details.statusCode, details.message);
  }
};

const deleteUser: RequestHandler<{ id: string }> = async (req, res) => {
  try {
    const user = await userService.deleteUser(req.params.id);

    logger.info(`User deleted: ${user.email}`);

    return sendSuccess(
      res,
      StatusCodes.OK,
      "User deleted successfully",
      user
    );
  } catch (error) {
    logger.error("Failed to delete user", error);

    const details = errorDetails(error, StatusCodes.NOT_FOUND);
    return sendError(res, details.statusCode, details.message);
  }
};

export {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};