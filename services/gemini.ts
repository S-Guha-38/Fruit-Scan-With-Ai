
import { GoogleGenAI, Type } from "@google/genai";
import { FruitAnalysis } from "../types";

export const analyzeFruit = async (base64Image: string): Promise<FruitAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const prompt = `Identify the fruit in this image. Provide the following information in a structured JSON format:
    - name: Common name of the fruit
    - scientificName: Scientific/Botanical name
    - confidence: Prediction confidence (0-100)
    - healthBenefits: A list of 4 key health benefits
    - nutritionalFacts: calories, vitaminC, fiber, potassium (approximate values for 100g)
    - culinaryUses: 3 common ways to use or consume this fruit
    - funFact: One interesting fact about this fruit
    
    If it is not a fruit, set name to "Unknown" and provide an empty object.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          scientificName: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          healthBenefits: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          nutritionalFacts: {
            type: Type.OBJECT,
            properties: {
              calories: { type: Type.STRING },
              vitaminC: { type: Type.STRING },
              fiber: { type: Type.STRING },
              potassium: { type: Type.STRING }
            },
            required: ["calories", "vitaminC", "fiber", "potassium"]
          },
          culinaryUses: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          funFact: { type: Type.STRING }
        },
        required: ["name", "scientificName", "confidence", "healthBenefits", "nutritionalFacts", "culinaryUses", "funFact"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data as FruitAnalysis;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not analyze the image accurately.");
  }
};
