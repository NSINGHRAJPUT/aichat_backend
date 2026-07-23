import { verifyToken } from "../utils/Jwt.js";
import User from "../models/User.js";

export const authMiddleware = async (req, res, next) => {
    try {
       const authHeader = req.headers.authorization;
       if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({message:"Unauthorized"});
       }
       const token = authHeader.split(" ")[1];
       const decoded = verifyToken(token);
       const user = await User.findById(decoded.userId);
       if(!user){
        return res.status(401).json({message:"Unauthorized"});
       }
       req.user = user;
       next();
    } catch (error) {
        console.error("Authentication failed")
        console.error(error.message)
        res.status(500).json({message:"Authentication failed"});
    }
}
