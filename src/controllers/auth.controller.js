import { authenticateGoogle } from "../services/AuthService.js";

export const googleLogin = async (req, res) => {
    try {
        const { token } = req.body;
        const { user, jwtToken } = await authenticateGoogle(token);
        res.status(200).json({ success: true, message: "Google login successful", user, jwtToken });
    } catch (error) {
        console.error("Google login failed")
        console.error(error.message)
        res.status(500).json({ message: "Google login failed" });
    }
}