import dotenv from "dotenv";

dotenv.config();

const PORT = Number(process.env.PORT || 5000);
const NODE_ENV = process.env.NODE_ENV || "development";

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error("Invalid PORT configuration");
}

const allowedEnvironments = [
    "development",
    "production",
    "test"
];

if (!allowedEnvironments.includes(NODE_ENV)) {
    throw new Error("Invalid NODE_ENV configuration");
}

const env = Object.freeze({
    PORT,
    NODE_ENV,
    MONGODB_URI: process.env.MONGODB_URI || "",
    CLIENT_URL:
        process.env.CLIENT_URL || "http://localhost:5173"
});

export default env;