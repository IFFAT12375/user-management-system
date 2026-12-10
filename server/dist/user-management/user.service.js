"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getUsers = exports.createUser = void 0;
const http_status_codes_1 = require("http-status-codes");
const user_model_1 = __importDefault(require("./user.model"));
const password_1 = require("../utils/password");
const types_1 = require("../types");
const toPublicUser = (user) => ({
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
});
const createUser = async ({ name, email, password }) => {
    const existingUser = await user_model_1.default.findOne({ email });
    if (existingUser) {
        throw new types_1.AppError("User with this email already exists", http_status_codes_1.StatusCodes.CONFLICT);
    }
    const hashedPassword = await (0, password_1.hashPassword)(password);
    const user = await user_model_1.default.create({
        name,
        email,
        password: hashedPassword,
        role: "User",
    });
    return toPublicUser(user);
};
exports.createUser = createUser;
const getUsers = async () => {
    const users = await user_model_1.default.find().select("-password");
    return users.map(toPublicUser);
};
exports.getUsers = getUsers;
const getUserById = async (id) => {
    const user = await user_model_1.default.findById(id).select("-password");
    if (!user) {
        throw new types_1.AppError("User not found", http_status_codes_1.StatusCodes.NOT_FOUND);
    }
    return toPublicUser(user);
};
exports.getUserById = getUserById;
const updateUser = async (id, data) => {
    const updates = {};
    if (data.name !== undefined)
        updates.name = data.name;
    if (data.email !== undefined)
        updates.email = data.email;
    const user = await user_model_1.default.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
    }).select("-password");
    if (!user) {
        throw new types_1.AppError("User not found", http_status_codes_1.StatusCodes.NOT_FOUND);
    }
    return toPublicUser(user);
};
exports.updateUser = updateUser;
const deleteUser = async (id) => {
    const user = await user_model_1.default.findByIdAndDelete(id);
    if (!user) {
        throw new types_1.AppError("User not found", http_status_codes_1.StatusCodes.NOT_FOUND);
    }
    return toPublicUser(user);
};
exports.deleteUser = deleteUser;
