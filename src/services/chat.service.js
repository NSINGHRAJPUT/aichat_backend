import Message from "../models/Message.js";

export const getMessagesService = async () => {
    return await Message.find()
        .populate("user", "name picture")
        .sort({
            createdAt: 1,
        });
};