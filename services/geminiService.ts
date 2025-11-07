import { GoogleGenAI, Chat, Content } from "@google/genai";
import { Message, MessageRole } from '../types';

const API_KEY = "AIzaSyBKpDAbQIeEgoyt438X3Zhujts475yJpyI";

let ai: GoogleGenAI | null = null;
try {
    if (!API_KEY) {
        throw new Error("Gemini API Key not found.");
    }
    ai = new GoogleGenAI({ apiKey: API_KEY });
} catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
}

const model = 'gemini-2.5-flash';
const systemInstruction = "You are 'Hope', a specialized AI assistant for rookie entrepreneurs. Your tone should be encouraging, insightful, and practical. Provide clear, actionable advice, break down complex business concepts into simple terms, and help users brainstorm ideas, validate concepts, and navigate the challenges of starting a company. Always be supportive and focus on empowering the user.";

// FIX: Explicitly setting the return type of the map callback to `Content | null` ensures
// that the created object's type is compatible with the `Content` interface. This allows
// the subsequent type predicate `part is Content` in the `.filter()` method to correctly
// validate and narrow down the type.
const convertMessagesToHistory = (messages: Message[]): Content[] => {
    return messages.map((msg): Content | null => {
        // Filter out error messages from history
        if (msg.role === MessageRole.ERROR) return null;
        return {
            role: msg.role, // 'user' or 'model'
            parts: [{ text: msg.text }]
        };
    }).filter((part): part is Content => part !== null);
};


export const getChatSessionFromHistory = (history: Message[]): Chat | null => {
    if (!ai) {
        console.error("GoogleGenAI not initialized. API key might be missing or invalid.");
        return null;
    }
    const formattedHistory = convertMessagesToHistory(history);
    return ai.chats.create({
        model: model,
        history: formattedHistory,
        config: {
            systemInstruction: systemInstruction,
        },
    });
};

export const sendMessageToModel = async (chat: Chat, message: string): Promise<string> => {
    try {
        const response = await chat.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        throw new Error("Failed to get a response from the AI. Please check your connection or API key setup.");
    }
};