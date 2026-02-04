
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const generateCreativeStrategy = async (industry: string, goals: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Act as a creative director for Red Cube, a world-class media agency. 
    Create a bold, high-converting creative strategy for a client in the ${industry} industry. 
    Their goal is: ${goals}.
    Provide the response in a structured JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          hook: {
            type: Type.STRING,
            description: "A short, punchy headline that grabs attention.",
          },
          vision: {
            type: Type.STRING,
            description: "A 2-sentence vision of how Red Cube will transform their brand.",
          },
          keyTactics: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Three specific media or web tactics to achieve their goal.",
          }
        },
        required: ["hook", "vision", "keyTactics"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return null;
  }
};
