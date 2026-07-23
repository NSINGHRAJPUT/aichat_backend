import Message from "../models/Message.js";

export const chatSocket = (io, socket) => {
    console.log(`${socket.user.name} Connected`);

    socket.join("general-room");

    socket.on("send-message", async ({ message }) => {
        try {
            const savedMessage = await Message.create({
                user: socket.user._id,
                message,
            });

            const populatedMessage = await Message.findById(savedMessage._id)
                .populate("user", "name picture");

            io.to("general-room").emit("receive-message", populatedMessage);
        } catch (error) {
            console.error(error);
        }
    });

    socket.on("disconnect", () => {
        console.log(`${socket.user.name} Disconnected`);
    });
};