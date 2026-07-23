import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/me", authMiddleware, async (req, res) => {
    return res.status(200).json({ success: true, message: "User fetched successfully", user: req.user });
})

export default router;