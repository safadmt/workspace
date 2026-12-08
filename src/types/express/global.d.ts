import { Types } from "mongoose";

declare global {
    // Add your function to globalThis
    // (the real global environment in TypeScript)
    interface Global {
        isNull: (value: any) => boolean;
        // OPTIONS: object;
        ObjectId: (value: string) => Types.ObjectId;
        // isTrue: (value: any) => boolean;
    }

    // Also required:
    // This ensures TS merges it with real globalThis
    var isNull: (value: any) => boolean;
    // var OPTIONS: object;
    var ObjectId: (value: string) => Types.ObjectId;
    // var isTrue: (value: any) => boolean;
}



export { };