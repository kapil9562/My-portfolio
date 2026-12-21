import db from "../db/chatDB";

export const saveMessage = async (message) => {
    return await db.messages.add({
        ...message,
        timestamp: Date.now()
    });
};

export const getMessages = async () => {
    return await db.messages.orderBy("timestamp").toArray();
};

export const clearMessages = async () => {
    await db.messages.clear();
};