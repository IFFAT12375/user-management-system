import mongoose from "mongoose";
import logger from "../utils/logger";

async function connectDB(url: string | undefined): Promise<void> {
    if (!url) {
        logger.error("MongoDB connection failed", "MONGO_URL is required");
        process.exit(1);
    }

    try {
        await mongoose.connect(url);
    logger.info("MongoDB connected successfully");
    } catch (error: unknown) {
    logger.error("MongoDB connection failed", error);
        process.exit(1);
    }
}

export default connectDB;