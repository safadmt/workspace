import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import mongoose from "mongoose";
import { AppError } from "../utils/index.ts";

export type ErrorDetail = { path: string; message: string };

type NormalizedError = {
    status: number;
    code: string;
    message: string;
    details: ErrorDetail[];
};

type ErrorMapper = (err: unknown) => NormalizedError | null;

type MongoDupError = {
    code?: number;
    keyValue?: Record<string, unknown>;
};

const sendError = (res: Response, { status, code, message, details }: NormalizedError) =>
    res.status(status).json({ success: false, message, code, details });

const mapAppError: ErrorMapper = (err) =>
    err instanceof AppError
        ? {
            status: err.statusCode,
            code: err.code,
            message: err.message,
            details: Array.isArray(err.details) ? err.details : [],
        }
        : null;

const mapZodError: ErrorMapper = (err) => {
    if (!(err instanceof ZodError)) return null;

    const details = err.issues.map((i) => {
        const path = i.path.join(".");
        return { path, message: path ? `${path}: ${i.message}` : i.message };
    });

    return {
        status: 400,
        code: "VALIDATION_ERROR",
        message: details[0]?.message ?? "Validation failed",
        details,
    };
};

const mapJsonSyntaxError: ErrorMapper = (err) =>
    err instanceof SyntaxError && "body" in err
        ? { status: 400, code: "BAD_REQUEST", message: "Invalid JSON body", details: [] }
        : null;

const mapHttpError: ErrorMapper = (err) => {
    const e = err as { status?: number; expose?: boolean; message?: string } | null;

    return e?.expose && e.status
        ? { status: e.status, code: "BAD_REQUEST", message: e.message ?? "Bad request", details: [] }
        : null;
};

const mapMongooseValidationError: ErrorMapper = (err) => {
    if (!(err instanceof mongoose.Error.ValidationError)) return null;

    const details = Object.values(err.errors).map((e) => ({
        path: e.path,
        message: e.name === "CastError" ? `Invalid value for ${e.path}` : e.message,
    }));

    return {
        status: 400,
        code: "VALIDATION_ERROR",
        message: details[0]?.message ?? "Database validation failed",
        details,
    };
};

const mapCastError: ErrorMapper = (err) =>
    err instanceof mongoose.Error.CastError
        ? {
            status: 400,
            code: err.kind === "ObjectId" ? "INVALID_ID" : "INVALID_VALUE",
            message: `Invalid ${err.path}`,
            details: [{ path: err.path, message: `Invalid value for ${err.path}` }],
        }
        : null;

const mapDuplicateKeyError: ErrorMapper = (err) => {
    const e = err as (MongoDupError & { cause?: MongoDupError }) | null;
    const dup = e?.code === 11000 ? e : e?.cause?.code === 11000 ? e.cause : null;
    if (!dup) return null;

    const fields = Object.keys(dup.keyValue ?? {});

    return {
        status: 409,
        code: "DUPLICATE_KEY",
        message: fields.length ? `Duplicate value for ${fields.join(", ")}` : "Duplicate key error",
        details: fields.map((path) => ({ path, message: `${path} already exists` })),
    };
};

const mappers: ErrorMapper[] = [
    mapAppError,
    mapZodError,
    mapJsonSyntaxError,
    mapHttpError,
    mapMongooseValidationError,
    mapCastError,
    mapDuplicateKeyError,
];

export function errorHandler(err: unknown, _req: Request, res: Response, next: NextFunction) {
    if (res.headersSent) return next(err);

    let mapped: NormalizedError | null = null;
    for (const map of mappers) {
        mapped = map(err);
        if (mapped) break;
    }

    const error = mapped ?? {
        status: 500,
        code: "INTERNAL_ERROR",
        message: "Internal server error",
        details: [],
    };

    if (error.status >= 500) console.error(err);

    return sendError(res, error);
}