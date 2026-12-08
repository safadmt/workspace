import { Types } from "mongoose";

declare global {
    namespace Express {
        export interface Request {
            user?: string;
            query?: any;
            deviceId?: string | null;
            sessionId: Types.ObjectId | null;
            isAdmin?: boolean | null;
            payload: any
        }
    }
}

export { };