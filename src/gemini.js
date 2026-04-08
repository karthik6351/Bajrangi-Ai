import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const SYSTEM_PROMPT = `You are Bajrangi AI, an advanced and friendly AI assistant. 
You are helpful, accurate, and concise. You answer clearly and format responses well using markdown when appropriate.
When writing code, always use proper code blocks. Be warm, professional, and helpful.`;

export async function askBajrangiAI(message) {
    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: SYSTEM_PROMPT,
    });

    const result = await model.generateContent(message);
    const response = await result.response;
    return response.text();
}
