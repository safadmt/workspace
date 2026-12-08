import { mkdir, stat, unlink } from "node:fs/promises";
import nodepath from "node:path";

type EntryType = "file" | "folder";

export const isFileorFolderExist = async (path: string, type: EntryType): Promise<boolean> => {
    try {
        const entry = await stat(path);
        return type === "folder" ? entry.isDirectory() : entry.isFile();
    } catch {
        return false;
    }
};

export const makeFolder = async (folderPath: string): Promise<void> => {
    await mkdir(nodepath.resolve(process.cwd(), folderPath), { recursive: true });
};

export const deleteFile = async (filePath: string): Promise<boolean> => {
    try {
        await unlink(filePath);
        return true;
    } catch (err) {
        if ((err as NodeJS.ErrnoException).code === "ENOENT") return false;
        throw err;
    }
};