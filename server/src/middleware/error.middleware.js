import env from "../config/env.js";
import ApiError from "../utils/ApiError.js";
import HTTP_STATUS from "../constants/httpStatus.js";

const errorMiddleware = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const requestedStatus = err.statusCode || err.status;

    const statusCode =
        Number.isInteger(requestedStatus) &&
        requestedStatus >= 400 &&
        requestedStatus <= 599
            ? requestedStatus
            : HTTP_STATUS.INTERNAL_SERVER_ERROR;

    let message = "Something went wrong";

    if (err instanceof ApiError && statusCode < 500) {
        message = err.message;
    } else if (statusCode === HTTP_STATUS.BAD_REQUEST) {
        message = "Invalid request";
    } else if (
        statusCode === HTTP_STATUS.PAYLOAD_TOO_LARGE
    ) {
        message = "Request payload is too large";
    }

    const response = {
        statusCode,
        success: false,
        message,
        errors:
            err instanceof ApiError && statusCode < 500
                ? err.errors
                : []
    };

    if (statusCode >= 500) {
        console.error("Request failed:", {
            name: err.name,
            statusCode
        });
    }

    if (env.NODE_ENV === "development") {
        response.errorType = err.name;
    }

    return res.status(statusCode).json(response);
};

export default errorMiddleware;