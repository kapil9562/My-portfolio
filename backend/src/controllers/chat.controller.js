
import { generateResponse } from "../services/ai.service.js";

export const chatController = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid message.",
            });
        }

        const trimmedMessage = message.trim();

        if (!trimmedMessage) {
            return res.status(400).json({
                success: false,
                message: "Message cannot be empty.",
            });
        }

        if (trimmedMessage.length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Message must not exceed 1000 characters.",
            });
        }

        res.setHeader("Content-Type", "text/event-stream");
        res.setHeader("Cache-Control", "no-cache, no-transform");
        res.setHeader("Connection", "keep-alive");
        res.flushHeaders();

        await generateResponse(trimmedMessage, (chunk) => {
            res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
        });

        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();

    } catch (error) {
        console.error("Chat Controller Error:", error);

        if (!res.headersSent) {
            return res.status(500).json({
                success: false,
                message: "Unable to generate response. Please try again.",
            });
        }

        res.write(`data: ${JSON.stringify({
            error: "Unable to generate response. Please try again."
        })}\n\n`);

        res.end();
    }
};
