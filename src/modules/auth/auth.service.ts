import UserRepository from "#modules/user/user.repository";
import { SessionRepository } from "./session.repository.ts";
import { AppError } from "#utils/appError";
import bcrypt from "bcrypt";
import { generateTokens } from "./auth.helper.ts";
import type {RegisterUserDTO } from "./auth.dto.ts";
import { isSame } from "#helper/other";
import type { IDeviceInfo } from "#utils/deviceInfo";


interface loginPayload {
    username?: string;
    email? : string;
    password: string;
    rememberMe: boolean;
}

export default class AuthService {
    private userRepository : UserRepository = new UserRepository();
    private sessionRepository : SessionRepository = new SessionRepository()
    constructor () {
        this.userRepository = new UserRepository()
    }
    async register(user: RegisterUserDTO) {

        const userExist = await this.userRepository.
            findByMobileEmailUserName(user.email, user.mobile as string, user.username);

        if (userExist) {  
            if (isSame(userExist.email,user.email) || isSame(userExist.mobile, user.mobile))
                throw AppError.badRequest("Unable to register with the provided details");
            else if (isSame(userExist.username, user.username))
                throw AppError.badRequest("Username is already taken.");
        }
        if (!isNull(user.password)) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password as string, salt);
        }
        await this.userRepository.createUser(user)
    }

    async login(body: loginPayload, deviceInfo:IDeviceInfo, _platform:string, deviceId:string) {
        const { password, username , email,rememberMe} = body;
        const user = await this.userRepository.findByEmailOrUsername(email as string,username as string)
        
        if (!user) {
            throw AppError.notFound("User not found");
        }

        if (!user.password && user.type === 1) {
            throw AppError.badRequest("Please login through google");
        }

        if (user.status === 2) throw AppError.badRequest("User is blocked");

      
        const isMatch = await bcrypt.compare(password as string, user.password as string);
        console.log(isMatch)
        if (!isMatch) {
            throw AppError.badRequest("Invalid username or password");
        }

        const {accessToken, refreshToken} = 
        await generateTokens("crm", String(user._id), deviceInfo,deviceId,rememberMe)

        return {accessToken, refreshToken,user}

    }
}