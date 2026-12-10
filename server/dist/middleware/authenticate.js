"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_codes_1 = require("http-status-codes");
const jwt_1 = require("../utils/jwt");
const apiResponse_1 = require("../utils/apiResponse");
const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return (0, apiResponse_1.sendError)(res, http_status_codes_1.StatusCodes.UNAUTHORIZED, "Access token is required");
        }
        const [scheme, token] = authHeader.split(" ");
        if (scheme !== "Bearer" || !token) {
            return (0, apiResponse_1.sendError)(res, http_status_codes_1.StatusCodes.UNAUTHORIZED, "Invalid authorization format");
        }
        const decoded = (0, jwt_1.verifyAccessToken)(token);
        req.user = decoded;
        next();
    }
    catch (error) {
        return (0, apiResponse_1.sendError)(res, http_status_codes_1.StatusCodes.UNAUTHORIZED, "Invalid or expired access token");
    }
};
exports.default = authenticate;
