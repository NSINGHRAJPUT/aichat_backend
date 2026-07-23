import { gemini } from "../config/gemini.js";

export const suggestReplyService = async (message) => {
    const prompt = `
You are a chat assistant.

Generate only ONE short and natural reply.

Message:
"${message}"

Return only the reply.
`;

    const response = await gemini.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
    });

    return response.text;
};