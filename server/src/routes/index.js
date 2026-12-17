import { Router } from "express";

import ApiResponse from "../utils/ApiResponse.js";
import HTTP_STATUS from "../constants/httpStatus.js";
import { isDBConnected } from "../config/db.js";

const router = Router();

// Application liveness check
router.get("/health", (req, res) => {
    return res.status(HTTP_STATUS.OK).json(
        new ApiResponse(
            HTTP_STATUS.OK,
            {
                status: "healthy",
                timestamp: new Date().toISOString(),
                uptime: Math.floor(process.uptime())
            },
            "Gym Application API is running"
        )
    );
});

// Database readiness check
router.get("/ready", (req, res) => {
    const databaseConnected = isDBConnected();

    const statusCode = databaseConnected
        ? HTTP_STATUS.OK
        : HTTP_STATUS.SERVICE_UNAVAILABLE;

    return res.status(statusCode).json(
        new ApiResponse(
            statusCode,
            {
                database: databaseConnected
                    ? "connected"
                    : "disconnected"
            },
            databaseConnected
                ? "Application is ready"
                : "Database is not connected"
        )
    );
});

export default router;