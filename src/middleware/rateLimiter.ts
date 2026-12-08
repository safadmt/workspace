import {rateLimit} from "express-rate-limit";


export const rateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 15 minutes
    limit: 5, 
    standardHeaders: true, 
    legacyHeaders: false,
    ipv6Subnet: 56, 
    handler: (_req,res,_next,options)=> {
        res.status(options.statusCode).json({
            success:false,
            CODE: "TOO_MANY_REQUEST",
            message: options.message
        })
    }
})