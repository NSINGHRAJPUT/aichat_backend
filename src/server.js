import "dotenv/config";
import http from "http";
import {Server} from "socket.io";
import jwt from "jsonwebtoken";
import Database from './config/database.js';
import { chatSocket } from "./sockets/chat.socket.js";
import User from "./models/User.js";

import app from "./app.js";

const server = http.createServer(app);

export const io = new Server(server,{
    cors:{
        origin:process.env.CLIENT_URL,
        credentials:true,
    }
})

io.use(async (socket, next) => {
    try {
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error("Authentication Error"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.userId);

        if (!user) {
            return next(new Error("User Not Found"));
        }

        socket.user = user;

        next();
    } catch (error) {
        next(new Error("Authentication Error"));
    }
});

io.on("connection", (socket)=>{
    chatSocket(io, socket);
})
await Database();

const PORT = process.env.PORT || 9999;

server.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})