import jwt from "jsonwebtoken";

export const generateToken = (user) => {
    return jwt.sign({
        userId:user._id,
        email:user.email,
    }, process.env.JWT_SECRET, {expiresIn:"1d"});
};

export const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};

export const decodeToken = (token) => {
    return jwt.decode(token);
};

