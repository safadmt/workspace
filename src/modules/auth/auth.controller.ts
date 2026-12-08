import { asyncErrorHandler ,ApiResponse} from "#middleware/asyncHandler";
import type { Request, Response } from "express";
import AuthService from "./auth.service.ts";
import { getDeviceInfo } from "#utils/deviceInfo";
import { AppError } from "#utils/appError";
import { randomUUID } from "node:crypto";

const authService = new AuthService();

export const registerUser = asyncErrorHandler(async(req,_res)=> {
    const payload = Object.assign(req.payload, {type:2}) 
    await authService.register(payload)
    return new ApiResponse(200, "Registration successfull", null)
})


export const login = asyncErrorHandler(async(req:Request, res: Response)=> {
    let deviceId = req.cookies.deviceId;
    const base = { httpOnly: true, secure: true, sameSite: "lax" as const };
    if(!deviceId) {
        deviceId = randomUUID();
        res.cookie("deviceId", deviceId, {
            ...base,
            maxAge: 1000 * 60 * 60 * 24 * 365 * 2, 
        })
    }
    
    const deviceInfo = {...getDeviceInfo(req), deviceId}

    if(isNull(deviceId)) 
        throw AppError.badRequest("DeviceId")

    const {accessToken,refreshToken, user} = await authService.
    login(req.payload,deviceInfo ,"crm", deviceId)
    delete user.password;
    res.cookie("accessToken", accessToken, {
        ...base,
        maxAge: 15 * 60 * 1000,
    });

    const days = req.payload.rememberMe ? 30 : 7
    res.cookie("refreshToken", refreshToken, {
        ...base,
        path: "/api/auth",   // only sent to auth routes
        maxAge: days * 24 * 60 * 60 * 1000 ,  
    });

    return new ApiResponse(200, "login successfull", { 
        data: {user}
    })

})