import mongoose, { type HydratedDocument } from "mongoose";
import type { UserRole } from "../types";

export interface UserDocument {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export type UserRecord = HydratedDocument<UserDocument>;

const userSchema = new mongoose.Schema<UserDocument>(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["User", "Admin"],
      default: "User",
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model<UserDocument>("User", userSchema);

export default User;
