
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URI;

export const api = axios.create({
    baseURL: `${BASE_URL}/api`,
    withCredentials: true,
});

export const chatApi = async (message, onChunk) => {
    const response = await fetch(`${BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ message })
    });

    if (!response.ok) throw new Error("Failed to generate response");

    if (!response.body) throw new Error("Streaming is not supported");

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let buffer = "";

    const processEvents = (events) => {
        for (const event of events) {
            const line = event.split("\n").find(line => line.startsWith("data: "));
            if (!line) continue;

            const data = JSON.parse(line.slice(6));

            if (data.text) onChunk(data.text);
            if (data.error) throw new Error(data.error);
        }
    };

    while (true) {
        const { done, value } = await reader.read();

        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });

        const events = buffer.split("\n\n");
        buffer = events.pop();

        processEvents(events);

        if (done) break;
    }

    if (buffer.trim()) {
        processEvents([buffer]);
    }
};
