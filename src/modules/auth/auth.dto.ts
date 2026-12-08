import type { ISession } from "./userSession.model.ts";
export interface RegisterUserDTO {
    firstName: string;
    lastName?: string;
    username : string;
    email : string;
    mobile? : string;
    password : string;
    type: 1 | 2;
}

export type CreateSessionDTO = Omit<
    ISession,
    "createdAt" | "updatedAt" | "lastUsedAt" | "revokedAt" | "revokedReason"
>;


