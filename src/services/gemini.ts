import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface Concept {
  title: string;
  definition: string;
  keyPoints: string[];
  example: string;
  category: string;
}

export async function generateRandomConcept(category: string): Promise<Concept> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a random, high-quality Computer Science concept related to "${category}". 
    Provide a clear title, a concise definition, 3-4 key points, and a practical example.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          definition: { type: Type.STRING },
          keyPoints: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          example: { type: Type.STRING },
          category: { type: Type.STRING }
        },
        required: ["title", "definition", "keyPoints", "example", "category"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function analyzeDocument(text: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following technical document text. 
    1. Provide a high-level summary.
    2. Extract key concepts and their brief explanations.
    3. List major takeaways or important things to note.
    
    Document Text:
    ${text.substring(0, 10000)}`, // Limit text size for safety
    config: {
      systemInstruction: "You are an expert Computer Science professor. Format your response in clear Markdown with headings and bullet points."
    }
  });

  return response.text || "Failed to analyze document.";
}
