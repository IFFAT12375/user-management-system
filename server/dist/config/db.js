"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const logger_1 = __importDefault(require("../utils/logger"));
async function connectDB(url) {
    if (!url) {
        logger_1.default.error("MongoDB connection failed", "MONGO_URL is required");
        process.exit(1);
    }
    try {
        await mongoose_1.default.connect(url);
        logger_1.default.info("MongoDB connected successfully");
    }
    catch (error) {
        logger_1.default.error("MongoDB connection failed", error);
        process.exit(1);
    }
}
exports.default = connectDB;
