import express from "express";

import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "./user.controller";

import userValidation from "./user.validation";
import validate from "../middleware/validate";

import authenticate from "../middleware/authenticate";
import authorizeAdmin from "../middleware/authorizeAdmin";

const router = express.Router();

router.post(
  "/",
  authenticate,
  authorizeAdmin,
  validate(userValidation.createUser),
  createUser,
);

router.get("/", authenticate, getUsers);

router.get(
  "/:id",
  authenticate,
  validate(userValidation.getUserById),
  getUserById,
);

router.patch(
  "/:id",
  authenticate,
  authorizeAdmin,
  validate(userValidation.updateUser),
  updateUser,
);

router.delete(
  "/:id",
  authenticate,
  authorizeAdmin,
  validate(userValidation.deleteUser),
  deleteUser,
);

export default router;
