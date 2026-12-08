import jwt from "jsonwebtoken";
import { env ,} from "#config";
import { AppError } from "#utils/appError";
import { SessionRepository} from "./session.repository.ts";
import { hashToken, type IDeviceInfo } from "#utils/index";

const sessionRepo = new SessionRepository();

interface tokenPayload {
    userId: string;
}

type tokenType = "access" | "refresh";
type Platform = 'web' | 'mobile' | 'desktop' | 'crm'

export const generateToken = (payload:tokenPayload,type:tokenType,
    platform: Platform,
    rememberMe:boolean = false
):Promise<string>=> {
    const expire = type === "access" ? "15m" : rememberMe ? "30d" : "7d"
    const secret = type === "access" ? `${env.JWT_ACCESS_SECRET}${platform}` : 
    `${env.JWT_REFRESH_SECRET}${platform}`
    return new Promise((resolve,reject)=> {
        jwt.sign(payload, secret, {algorithm: "HS256",expiresIn:expire}, function(err,token) {
        if(err) {
            reject(err)
        }
        resolve(token as string);
    });
    })
    
}

export const verifyToken = (token:string,type:tokenType,platform:Platform):Promise<string>=> {
    const secret = type === "access" ? `${env.JWT_ACCESS_SECRET}${platform}` :
        `${env.JWT_REFRESH_SECRET}${platform}`
    return new Promise((resolve,reject)=> {
        jwt.verify(token, secret, function (err, decoded) {
            if (err) {
                reject(err);
            }
            resolve(decoded as string);
        })
    })
    
}

interface tokenReturn {
    accessToken: string,
    refreshToken: string
}

export const generateTokens = async(platform:Platform, userId:string,deviceInfo:IDeviceInfo,deviceId:string,rememberMe:boolean = false):Promise<tokenReturn>=> {
    const accessToken = await generateToken({userId},"access", platform)
    const refreshToken = await generateToken({userId},"refresh", platform,rememberMe);

    
    const payload = Object.assign(deviceInfo, {
        user:ObjectId(userId), 
        tokenHash: hashToken(refreshToken),
        deviceId,
        deviceType: platform
    })
    
    const session = await sessionRepo.create(payload);

    if(!session) {
        throw new AppError("Failed to create session")
    }
    return {
        accessToken,
        refreshToken
    }
}

