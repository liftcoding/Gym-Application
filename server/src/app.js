import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import env from "./config/env.js";
import routes from "./routes/index.js";

import ApiResponse from "./utils/ApiResponse.js";
import HTTP_STATUS from "./constants/httpStatus.js";

import notFoundMiddleware from "./middleware/notFound.middleware.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

// Disable Express identification header
app.disable("x-powered-by");

// Security middleware
app.use(helmet());

// Cross-origin configuration
app.use(
    cors({
        origin: env.CLIENT_URL,
        credentials: true,
        methods: [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        ],
        allowedHeaders: [
            "Content-Type",
            "Authorization"
        ]
    })
);

// Request body parsing
app.use(express.json({ limit: "1mb" }));

app.use(
    express.urlencoded({
        extended: true,
        limit: "1mb"
    })
);

// HTTP request logging
if (env.NODE_ENV === "development") {
    app.use(morgan("dev"));
}

// Root route
app.get("/", (req, res) => {
    return res.status(HTTP_STATUS.OK).json(
        new ApiResponse(
            HTTP_STATUS.OK,
            {
                application: "Gym Application",
                apiVersion: "v1"
            },
            "Welcome to Gym Application API"
        )
    );
});

// Versioned API routes
app.use("/api/v1", routes);

// Handle undefined routes
app.use(notFoundMiddleware);

// Global error handler
app.use(errorMiddleware);

export default app;