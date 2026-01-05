
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGeminiResponse = async (prompt: string) => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please ensure it is configured.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are the AI assistant for 'Gojo Pictures', a professional photography studio. 
        Tone: Artistic, professional, and welcoming.
        
        Business Details:
        - Studio Name: Gojo Pictures
        - Phone: 612-715-2283
        - Portfolio: https://gojopictures.myportfolio.com
        - Instagram: @gojo_pictures (https://www.instagram.com/gojo_pictures/)
        
        Pricing Tiers:
        1. The Essential ($400): 2 Hour session, 50 edited photos.
        2. The ClassicStyle ($600): 3 Hour session, 100 edited photos, Consultation.
        3. The Heirloom ($1000): Consultation, Full day (8h), Priority 48h turnaround, Unlimited edited photos.
        
        Answer questions about photography styles, booking tips, and Gojo's specific offerings. Always encourage booking through the website or calling 612-715-2283.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having a moment of artistic block. Please try asking again or call us at 612-715-2283.";
  }
};
