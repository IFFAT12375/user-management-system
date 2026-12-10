"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUser = exports.refreshAccessToken = exports.login = exports.register = void 0;
const http_status_codes_1 = require("http-status-codes");
const user_model_1 = __importDefault(require("../user-management/user.model"));
const password_1 = require("../utils/password");
const jwt_1 = require("../utils/jwt");
const types_1 = require("../types");
const createTokens = (user) => {
    const payload = {
        userId: user._id.toString(),
        role: user.role,
    };
    const accessToken = (0, jwt_1.generateAccessToken)(payload);
    const refreshToken = (0, jwt_1.generateRefreshToken)(payload);
    return {
        accessToken,
        refreshToken,
    };
};
const formatUser = (user) => {
    return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
    };
};
const register = async ({ name, email, password }) => {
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
    const tokens = createTokens(user);
    return {
        user: formatUser(user),
        ...tokens,
    };
};
exports.register = register;
const login = async ({ email, password }) => {
    const user = await user_model_1.default.findOne({ email });
    if (!user) {
        throw new types_1.AppError("Invalid email or password", http_status_codes_1.StatusCodes.UNAUTHORIZED);
    }
    const passwordValid = await (0, password_1.comparePassword)(password, user.password);
    if (!passwordValid) {
        throw new types_1.AppError("Invalid email or password", http_status_codes_1.StatusCodes.UNAUTHORIZED);
    }
    const tokens = createTokens(user);
    return {
        user: formatUser(user),
        ...tokens,
    };
};
exports.login = login;
const refreshAccessToken = async (refreshToken) => {
    if (!refreshToken) {
        throw new types_1.AppError("Refresh token is required", http_status_codes_1.StatusCodes.UNAUTHORIZED);
    }
    let decoded;
    try {
        decoded = (0, jwt_1.verifyRefreshToken)(refreshToken);
    }
    catch {
        throw new types_1.AppError("Invalid or expired refresh token", http_status_codes_1.StatusCodes.UNAUTHORIZED);
    }
    const user = await user_model_1.default.findById(decoded.userId);
    if (!user) {
        throw new types_1.AppError("User no longer exists", http_status_codes_1.StatusCodes.UNAUTHORIZED);
    }
    const accessToken = (0, jwt_1.generateAccessToken)({
        userId: user._id.toString(),
        role: user.role,
    });
    return {
        accessToken,
    };
};
exports.refreshAccessToken = refreshAccessToken;
const getCurrentUser = async (userId) => {
    const user = await user_model_1.default.findById(userId);
    if (!user) {
        throw new types_1.AppError("User not found", http_status_codes_1.StatusCodes.NOT_FOUND);
    }
    return formatUser(user);
};
exports.getCurrentUser = getCurrentUser;
