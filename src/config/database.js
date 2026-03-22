import mongoose from "mongoose";
import config from "./config.js";

async function connectDB() {
    try {
        await mongoose.connect(config.MONGO_URI);
        console.log("Connected to DB");
    } catch (error) {
        console.error("Failed to connect to DB:", error.message);
        throw error;
    }
}

export default connectDB;
