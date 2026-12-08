import type { Request, Response, NextFunction ,RequestHandler} from "express";

export class ApiResponse<T = unknown> {
    readonly success: boolean;
    readonly status: number;
    readonly message: string;
    readonly data: T | null;

    constructor(status: number, message: string = "Success", data: T | null = null) {
        this.success = status < 400;
        this.status = status;
        this.message = message;
        this.data = data;
    }
}
export const asyncErrorHandler = (
    fn: (
        req: Request,
        res: Response,
        next: NextFunction
    ) => Promise<unknown>
): RequestHandler =>
    (_req, _res, _next) => {
        fn(_req, _res, _next)
            .then(result => {
                if (result instanceof ApiResponse && !_res.headersSent) {
                    _res.status(result.status).json({
                        success: result.status < 400,
                        message: result.message ?? "",
                        data: result.data,
                    });
                }
            })
            .catch(_next);
    };


