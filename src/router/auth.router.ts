import {controller,validation } from "#modules/auth/index"
import { Router } from "express";
const router =  Router();
import { validateBody ,rateLimiter} from "#middleware/index";

router.post("/register",validateBody(validation.register), controller.registerUser);
router.post("/login",rateLimiter, validateBody(validation.login), controller.login);

export default router;