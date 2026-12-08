export type FileType = "Video" | "Document" | "Image";

const MB = 1024 * 1024;

export const ALLOWED_MIME_TYPES: Record<FileType, readonly string[]> = {
    Image: ["image/jpeg", "image/png", "image/webp", "image/gif"],
    Video: ["video/mp4", "video/webm", "video/quicktime"],
    Document: [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
};

export const DEFAULT_LIMITS: Record<FileType, { fileSize: number; files: number }> = {
    Image: { fileSize: 5 * MB, files: 5 },
    Video: { fileSize: 100 * MB, files: 1 },
    Document: { fileSize: 10 * MB, files: 5 },
};

export const WEBP_QUALITY = 80;