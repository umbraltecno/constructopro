
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const calculateMaterials = async (prompt: string): Promise<any> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Actua como un experto en construcción. Calcula los materiales necesarios para: ${prompt}. Considera desperdicios del 10%. Devuelve los resultados en un formato JSON estructurado.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          materials: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                quantity: { type: Type.NUMBER },
                unit: { type: Type.STRING },
                reasoning: { type: Type.STRING }
              },
              required: ["name", "quantity", "unit", "reasoning"]
            }
          }
        },
        required: ["materials"]
      }
    }
  });

  return JSON.parse(response.text);
};
