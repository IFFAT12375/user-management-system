"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_codes_1 = require("http-status-codes");
const apiResponse_1 = require("../utils/apiResponse");
const authorizeAdmin = (req, res, next) => {
    if (!req.user) {
        return (0, apiResponse_1.sendError)(res, http_status_codes_1.StatusCodes.UNAUTHORIZED, "Authentication required");
    }
    if (req.user.role !== "Admin") {
        return (0, apiResponse_1.sendError)(res, http_status_codes_1.StatusCodes.FORBIDDEN, "Admin access required");
    }
    next();
};
exports.default = authorizeAdmin;
