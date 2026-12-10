import { StatusCodes } from "http-status-codes";
import User, { type UserRecord } from "./user.model";
import { hashPassword } from "../utils/password";
import {
  AppError,
  type PublicUser,
  type RegisterInput,
  type UpdateUserInput,
} from "../types";

const toPublicUser = (user: UserRecord): PublicUser => ({
  _id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
});

const createUser = async ({ name, email, password }: RegisterInput) => {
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

  return toPublicUser(user);
};

const getUsers = async (): Promise<PublicUser[]> => {
  const users = await User.find().select("-password");
  return users.map(toPublicUser);
};

const getUserById = async (id: string) => {
  const user = await User.findById(id).select("-password");

  if (!user) {
    throw new AppError("User not found", StatusCodes.NOT_FOUND);
  }

  return toPublicUser(user);
};

const updateUser = async (id: string, data: UpdateUserInput) => {
  const updates: UpdateUserInput = {};
  if (data.name !== undefined) updates.name = data.name;
  if (data.email !== undefined) updates.email = data.email;

  const user = await User.findByIdAndUpdate(
    id,
    updates,
    {
      new: true,
      runValidators: true,
    },
  ).select("-password");

  if (!user) {
    throw new AppError("User not found", StatusCodes.NOT_FOUND);
  }

  return toPublicUser(user);
};

const deleteUser = async (id: string) => {
  const user = await User.findByIdAndDelete(id);

  if (!user) {
    throw new AppError("User not found", StatusCodes.NOT_FOUND);
  }

  return toPublicUser(user);
};

export {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};