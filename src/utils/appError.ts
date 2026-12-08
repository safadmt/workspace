export type ErrorDetails = Record<string, unknown>;

export class AppError extends Error {
    readonly statusCode: number;
    readonly code: string;
    readonly details?: ErrorDetails;

    constructor(
        message: string,
        statusCode: number = 500,
        code: string = "INTERNAL_ERROR",
        details?: ErrorDetails,
    ) {
        super(message);
        this.name = "AppError";
        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
    }
    
    static badRequest(msg = "Bad request", details?: ErrorDetails) {
        return new AppError(msg, 400, "BAD_REQUEST", details);
    }
    static unauthorized(msg = "Unauthorized", details?: ErrorDetails) {
        return new AppError(msg, 401, "UNAUTHORIZED", details);
    }
    static forbidden(msg = "Forbidden", details?: ErrorDetails) {
        return new AppError(msg, 403, "FORBIDDEN", details);
    }
    static notFound(msg = "Not found", details?: ErrorDetails) {
        return new AppError(msg, 404, "NOT_FOUND", details);
    }
    static conflict(msg = "Conflict", details?: ErrorDetails) {
        return new AppError(msg, 409, "CONFLICT", details);
    }
}