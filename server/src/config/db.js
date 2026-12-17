import mongoose from "mongoose";
import env from "./env.js";

export const connectDB = async () => {
    if (!env.MONGODB_URI) {
        throw new Error("MONGODB_URI is not configured");
    }

    await mongoose.connect(env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000
    });

    console.log("MongoDB connected successfully");
};

export const disconnectDB = async () => {
    await mongoose.disconnect();

    console.log("MongoDB disconnected successfully");
};

export const isDBConnected = () => {
    return mongoose.connection.readyState === 1;
};