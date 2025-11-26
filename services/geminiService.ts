import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMotivation = async (studentName: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      You are a strict but encouraging exam proctor. 
      Generate a very short (max 2 sentences) motivational welcome message for a student named "${studentName}" 
      who is about to start a secure computer-based exam. 
      Remind them to focus and wish them luck.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Good luck on your exam. Stay focused!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Welcome, ${studentName}. Good luck on your exam.`;
  }
};
