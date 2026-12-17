import app from "./app.js";
import env from "./config/env.js";

import {
    connectDB,
    disconnectDB
} from "./config/db.js";

let server;
let isShuttingDown = false;

const startServer = async () => {
    try {
        // Connect to MongoDB when configured
        if (env.MONGODB_URI) {
            await connectDB();
        } else if (env.NODE_ENV === "production") {
            throw new Error("MONGODB_URI is required");
        } else {
            console.warn(
                "MongoDB URI is missing. Running without database."
            );
        }

        server = app.listen(env.PORT, () => {
            console.log("--------------------------------");
            console.log("Gym Application Backend");
            console.log(`Environment: ${env.NODE_ENV}`);
            console.log(`Port: ${env.PORT}`);
            console.log(
                `Server: http://localhost:${env.PORT}`
            );
            console.log("--------------------------------");
        });

        server.on("error", async (error) => {
            console.error(
                "HTTP server error:",
                error.code || error.name
            );

            await shutdown("SERVER_ERROR", 1);
        });
    } catch (error) {
        console.error("Server startup failed:", error.name);

        if (error.message === "MONGODB_URI is required") {
            console.error(error.message);
        }

        await shutdown("STARTUP_ERROR", 1);
    }
};

const shutdown = async (signal, exitCode = 0) => {
    if (isShuttingDown) {
        return;
    }

    isShuttingDown = true;

    console.log(`${signal} received. Shutting down...`);

    const forceShutdown = setTimeout(() => {
        console.error("Shutdown timeout exceeded");
        process.exit(1);
    }, 10000);

    forceShutdown.unref();

    try {
        if (server?.listening) {
            await new Promise((resolve, reject) => {
                server.close((error) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve();
                    }
                });
            });
        }

        await disconnectDB();

        clearTimeout(forceShutdown);
        process.exit(exitCode);
    } catch (error) {
        console.error("Shutdown failed:", error.name);

        clearTimeout(forceShutdown);
        process.exit(1);
    }
};

// Handle termination signals
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();