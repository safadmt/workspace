import authRouter from "./auth.router.ts";

import { Router } from "express";;
const router = Router();

router.use("/auth", authRouter);

export default router;