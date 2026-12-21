
import ai from "../config/ai.js";
import portfolioPrompt from "../prompts/portfolioPrompt.js";

const MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.6-flash",
    "gemini-3.5-flash",
    "gemini-3.7-flash",
    "gemini-3.8-flash",
].filter(Boolean);

async function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export const generateResponse = async (messages, onChunk) => {
    let lastError;

    for (const model of MODELS) {
        try {
            const response = await ai.models.generateContentStream({
                model,
                config: {
                    systemInstruction: portfolioPrompt,
                    temperature: 0.3,
                    maxOutputTokens: 500,
                },
                contents: messages,
            });

            for await (const chunk of response) {
                const text = chunk?.text;

                if (text) {
                    onChunk(text);
                }
            }

            return;
        } catch (error) {
            if (error.status === 429) {
                console.warn("Rate limit hit, backing off...");
                await delay(5000);
            }

            lastError = error;

            console.error(`Gemini ${model} failed:`, error?.message || error);
        }
    }

    throw new Error(
        `All Gemini models failed: ${lastError?.message || "Unknown error"}`
    );
};

export default generateResponse;
