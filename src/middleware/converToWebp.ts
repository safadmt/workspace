import type { Request, RequestHandler } from "express";
import nodepath from "node:path";
import { stat } from "node:fs/promises";
import sharp from "sharp";
import { AppError } from "#utils/appError";
import { deleteFile } from "#utils/fileHandle";
import { WEBP_QUALITY } from "#config/upload";

type UploadedFile = Express.Multer.File;

// Normalises req.file / req.files (array or fields object) into one array
const getUploadedFiles = (req: Request): UploadedFile[] => {
    if (req.file) return [req.file];
    if (Array.isArray(req.files)) return req.files;
    if (req.files) return Object.values(req.files).flat();
    return [];
};

const needsConversion = (file: UploadedFile): boolean =>
    file.mimetype.startsWith("image/") && file.mimetype !== "image/webp";

const convertFileToWebp = async (file: UploadedFile, quality: number): Promise<void> => {
    const { dir, name } = nodepath.parse(file.path);
    const outputPath = nodepath.join(dir, `${name}.webp`);

    await sharp(file.path, { animated: true }) // keeps GIF animation
        .rotate() // applies EXIF orientation before metadata is stripped
        .webp({ quality })
        .toFile(outputPath);

    await deleteFile(file.path);

    const { size } = await stat(outputPath);
    Object.assign(file, {
        path: outputPath,
        filename: `${name}.webp`,
        mimetype: "image/webp",
        size,
    });
};

export const convertImagesToWebp = (quality = WEBP_QUALITY): RequestHandler =>
    async (req, _res, next) => {
        const files = getUploadedFiles(req);
        try {
            await Promise.all(files.filter(needsConversion).map((f) => convertFileToWebp(f, quality)));
            next();
        } catch {
            // Don't leave orphaned uploads behind if any conversion fails
            await Promise.allSettled(files.map((f) => deleteFile(f.path)));
            next(AppError.badRequest("Invalid or corrupted image file"));
        }
    };