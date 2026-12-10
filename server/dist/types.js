"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorDetails = exports.AppError = void 0;
class AppError extends Error {
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.name = "AppError";
    }
}
exports.AppError = AppError;
const errorDetails = (error, fallbackStatus) => ({
    statusCode: error instanceof AppError ? error.statusCode : fallbackStatus,
    message: error instanceof Error ? error.message : "Unexpected error",
});
exports.errorDetails = errorDetails;
