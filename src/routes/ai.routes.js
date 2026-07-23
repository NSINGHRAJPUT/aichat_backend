import { Router } from "express";
import { suggestReply } from "../controllers/ai.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.post(
    "/suggest-reply",
    authMiddleware,
    suggestReply
);

export default router;