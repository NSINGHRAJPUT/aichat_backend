import { Router } from "express";

import { getMessages } from "../controllers/chat.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get(
    "/messages",
    authMiddleware,
    getMessages
);

export default router;