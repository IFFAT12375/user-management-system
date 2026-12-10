"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyRefreshToken = exports.verifyAccessToken = exports.generateRefreshToken = exports.generateAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const getSecret = (key) => {
    const secret = process.env[key];
    if (!secret) {
        throw new Error(`${key} is required`);
    }
    return secret;
};
const getExpiration = (key, fallback) => (process.env[key] || fallback);
const generateAccessToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, getSecret("JWT_ACCESS_SECRET"), {
        expiresIn: getExpiration("JWT_ACCESS_EXPIRES_IN", "15m"),
    });
};
exports.generateAccessToken = generateAccessToken;
const generateRefreshToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, getSecret("JWT_REFRESH_SECRET"), {
        expiresIn: getExpiration("JWT_REFRESH_EXPIRES_IN", "7d"),
    });
};
exports.generateRefreshToken = generateRefreshToken;
const verifyToken = (token, secret) => {
    const decoded = jsonwebtoken_1.default.verify(token, secret);
    if (typeof decoded === "string" ||
        typeof decoded.userId !== "string" ||
        (decoded.role !== "User" && decoded.role !== "Admin")) {
        throw new Error("Invalid token payload");
    }
    return { userId: decoded.userId, role: decoded.role };
};
const verifyAccessToken = (token) => {
    return verifyToken(token, getSecret("JWT_ACCESS_SECRET"));
};
exports.verifyAccessToken = verifyAccessToken;
const verifyRefreshToken = (token) => {
    return verifyToken(token, getSecret("JWT_REFRESH_SECRET"));
};
exports.verifyRefreshToken = verifyRefreshToken;
