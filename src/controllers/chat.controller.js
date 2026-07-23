import { getMessagesService } from "../services/chat.service.js";

export const getMessages = async (req, res) => {
    try {
        const messages = await getMessagesService();

        return res.status(200).json({
            success: true,
            data: messages,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};