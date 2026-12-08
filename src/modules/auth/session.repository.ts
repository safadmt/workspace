import type { Types } from "mongoose";
import UserSession from "./userSession.model.ts";
import type { CreateSessionDTO } from "./auth.dto.ts";


type Id = Types.ObjectId | string;



export class SessionRepository {
    async create (payload: CreateSessionDTO) {
        return new UserSession(payload).save();
    }

    async findByTokenHash (tokenHash: string) {
        return UserSession.findOne({
            tokenHash,
            revokedAt: null,
            expiresAt: { $gt: new Date() },
        }).select("+tokenHash");
    }

    async findActiveByUser (userId: Id) {
        return UserSession.find({
            user: userId,
            revokedAt: null,
            expiresAt: { $gt: new Date() },
        })
            .sort({ lastUsedAt: -1 })
            .lean();
    }

    async touch (id: Id) {
        return UserSession.updateOne({ _id: id }, { lastUsedAt: new Date() });
    }

    // async revoke (id: Id, reason: SessionRevokedReason) {
    //     return UserSession.updateOne(
    //         { _id: id },
    //         { revokedAt: new Date(), revokedReason: reason }
    //     );
    // }

    // async revokeAllForUser (userId: Id, reason: SessionRevokedReason) {
    //     return UserSession.updateMany(
    //         { user: userId, revokedAt: null },
    //         { revokedAt: new Date(), revokedReason: reason }
    //     );
    // }

};