import {OAuth2Client} from "google-auth-library";
import User from "../models/User.js";
import {generateToken} from "../utils/Jwt.js";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const authenticateGoogle = async (token) => {
    try {
        const ticket = await client.verifyIdToken({
            idToken:token,
            audience:process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        let user = await User.findOne({googleId:payload.sub});
        if(!user){
            user = await User.create({
                name:payload.name,
                email:payload.email,
                picture:payload.picture,
                googleId:payload.sub,
            });
        }

        const jwtToken = generateToken(user);
        return {user, jwtToken};
    }
    catch (error) {
        console.error("Google authentication failed")
        console.error(error.message)
        throw error;
    }
}
