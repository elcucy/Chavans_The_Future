import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client only if the key is available, but handle graceful degradation
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

const SYSTEM_INSTRUCTION = `
You are the virtual assistant for "Chavans", a premier innovative solutions company.
Your tone is professional, welcoming, and concise.
You can answer questions about:
1. Business Consulting
2. Digital Transformation
3. Architectural Design
4. Custom Software Development

If asked about pricing, suggest they use the contact form for a custom quote.
Keep responses under 50 words unless asked for detail.
`;

export const generateChatResponse = async (
  message: string,
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  if (!ai) {
    return "I am currently offline (API Key missing). Please contact support directly.";
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server. Please try again later.";
  }
};
