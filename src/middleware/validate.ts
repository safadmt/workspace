import type { NextFunction, Request, Response } from "express"
import { type ZodType } from "zod"

export const validateBody = (schema : ZodType)=> {
    return async (req:Request,_res:Response,next:NextFunction) => {
            const payload = await schema.safeParseAsync(req.body);
            if(payload.success) {
                req.payload = payload.data;
                next()
            }else {
                next(payload.error)
            }
            

    }
}