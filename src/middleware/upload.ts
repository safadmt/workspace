import multer, { type FileFilterCallback } from "multer";
import type { Request, RequestHandler } from "express";
import nodepath from "node:path";
import { randomUUID } from "node:crypto";
import { AppError } from "#utils/appError";
import { makeFolder } from "#utils/fileHandle";
import { ALLOWED_MIME_TYPES, DEFAULT_LIMITS, type FileType } from "#config/upload";
import { convertImagesToWebp } from "./converToWebp.ts";

interface UploadOptions {
    uploadPath: string;
    fileType?: FileType;
    limitOptions?: { fileSize?: number; files?: number };
}

const buildStorage = (uploadPath: string) =>
    multer.diskStorage({
        destination: async (_req, _file, cb) => {
            try {
                await makeFolder(uploadPath);
                cb(null, nodepath.resolve(process.cwd(), uploadPath));
            } catch (err) {
                cb(err as Error, "");
            }
        },
        filename: (_req, file, cb) => {
            const ext = nodepath.extname(file.originalname).toLowerCase();
            cb(null, `${randomUUID()}${ext}`);
        },
    });

const buildFileFilter =
    (fileType: FileType) =>
        (_req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
            const allowed = ALLOWED_MIME_TYPES[fileType];
            if (allowed.includes(file.mimetype)) return cb(null, true);
            cb(AppError.badRequest(`Invalid file type. Allowed: ${allowed.join(", ")}`));
        };

const buildLimits = (fileType: FileType, overrides: UploadOptions["limitOptions"] = {}) => ({
    fileSize: overrides.fileSize ?? DEFAULT_LIMITS[fileType].fileSize,
    files: overrides.files ?? DEFAULT_LIMITS[fileType].files,
});

export const uploadFile = ({ uploadPath, fileType = "Image", limitOptions }: UploadOptions) => {
    const upload = multer({
        storage: buildStorage(uploadPath),
        fileFilter: buildFileFilter(fileType),
        limits: buildLimits(fileType, limitOptions),
    });

    const afterUpload: RequestHandler[] = fileType === "Image" ? [convertImagesToWebp()] : [];

    return {
        single: (field: string): RequestHandler[] => [upload.single(field), ...afterUpload],
        array: (field: string, maxCount?: number): RequestHandler[] => [
            upload.array(field, maxCount),
            ...afterUpload,
        ],
        fields: (fields: multer.Field[]): RequestHandler[] => [upload.fields(fields), ...afterUpload],
    };
};