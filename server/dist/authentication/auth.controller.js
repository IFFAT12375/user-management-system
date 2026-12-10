"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.logout = exports.refresh = exports.login = exports.register = void 0;
const http_status_codes_1 = require("http-status-codes");
const authService = __importStar(require("./auth.service"));
const apiResponse_1 = require("../utils/apiResponse");
const logger_1 = __importDefault(require("../utils/logger"));
const types_1 = require("../types");
const refreshCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
};
const register = async (req, res) => {
    try {
        const result = await authService.register(req.body);
        res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);
        logger_1.default.info(`User registered: ${result.user.email}`);
        return (0, apiResponse_1.sendSuccess)(res, http_status_codes_1.StatusCodes.CREATED, "User registered successfully", {
            user: result.user,
            accessToken: result.accessToken,
        });
    }
    catch (error) {
        logger_1.default.error("Registration failed", error);
        const details = (0, types_1.errorDetails)(error, http_status_codes_1.StatusCodes.BAD_REQUEST);
        return (0, apiResponse_1.sendError)(res, details.statusCode, details.message);
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const result = await authService.login(req.body);
        res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);
        logger_1.default.info(`User logged in: ${result.user.email}`);
        return (0, apiResponse_1.sendSuccess)(res, http_status_codes_1.StatusCodes.OK, "Login successful", {
            user: result.user,
            accessToken: result.accessToken,
        });
    }
    catch (error) {
        logger_1.default.error("Login failed", error);
        const details = (0, types_1.errorDetails)(error, http_status_codes_1.StatusCodes.UNAUTHORIZED);
        return (0, apiResponse_1.sendError)(res, details.statusCode, details.message);
    }
};
exports.login = login;
const refresh = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        const result = await authService.refreshAccessToken(refreshToken);
        return (0, apiResponse_1.sendSuccess)(res, http_status_codes_1.StatusCodes.OK, "Access token refreshed successfully", result);
    }
    catch (error) {
        logger_1.default.error("Token refresh failed", error);
        const details = (0, types_1.errorDetails)(error, http_status_codes_1.StatusCodes.UNAUTHORIZED);
        return (0, apiResponse_1.sendError)(res, details.statusCode, details.message);
    }
};
exports.refresh = refresh;
const logout = async (req, res) => {
    try {
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });
        return (0, apiResponse_1.sendSuccess)(res, http_status_codes_1.StatusCodes.OK, "Logout successful");
    }
    catch (error) {
        logger_1.default.error("Logout failed", error);
        return (0, apiResponse_1.sendError)(res, http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR, "Logout failed");
    }
};
exports.logout = logout;
const getMe = async (req, res) => {
    try {
        if (!req.user) {
            return (0, apiResponse_1.sendError)(res, http_status_codes_1.StatusCodes.UNAUTHORIZED, "Authentication required");
        }
        const user = await authService.getCurrentUser(req.user.userId);
        return (0, apiResponse_1.sendSuccess)(res, http_status_codes_1.StatusCodes.OK, "Current user retrieved successfully", { user });
    }
    catch (error) {
        const details = (0, types_1.errorDetails)(error, http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR);
        return (0, apiResponse_1.sendError)(res, details.statusCode, details.message);
    }
};
exports.getMe = getMe;
