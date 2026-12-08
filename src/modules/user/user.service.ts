import { AppError} from "#utils/appError";
import type { IUser } from "./user.model.ts";
import UserRepository from "./user.repository.ts";
import {SessionRepository} from "../auth/session.repository.ts";
import { isValidObjectId } from "mongoose";

export default class UserService {
    private userRepository: UserRepository = new UserRepository();
    private sessionRepository: SessionRepository = new SessionRepository();
    constructor() {
        this.userRepository = new UserRepository();
        this.sessionRepository = new SessionRepository();
    }


    async getUserDetails (userId?:string): Promise<IUser | null> {
        if(!userId) {
            throw AppError.badRequest("User id is required");
        }
        if(!isValidObjectId(userId)) {
            throw AppError.badRequest("Invalid user id");
        }
        const user = await this.userRepository.findById(userId as string);
        if(!user) {
            throw AppError.notFound("User not found");
        }
        delete user.password;
        return user;
    }


    async updateUser() {

    }

    async deleteUser() {

    }


    async listUser () {

    }
    
}