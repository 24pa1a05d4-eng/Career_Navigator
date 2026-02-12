
import { GoogleGenAI, Type } from "@google/genai";
import { CareerFormData, AIResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    paths: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          path_name: { type: Type.STRING },
          description: { type: Type.STRING },
          suitable_for: { type: Type.STRING },
          duration: { type: Type.STRING },
          cost_estimate: { type: Type.STRING },
          required_exams: { type: Type.ARRAY, items: { type: Type.STRING } },
          roadmap_steps: { type: Type.ARRAY, items: { type: Type.STRING } },
          skills_needed: { type: Type.ARRAY, items: { type: Type.STRING } },
          scholarships: { type: Type.ARRAY, items: { type: Type.STRING } },
          job_roles: { type: Type.ARRAY, items: { type: Type.STRING } },
          salary_range: { type: Type.STRING },
          risk_level: { type: Type.STRING },
          backup_options: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["path_name", "description", "roadmap_steps"]
      }
    }
  },
  required: ["paths"]
};

export const generateCareerRoadmap = async (data: CareerFormData): Promise<AIResponse> => {
  const prompt = `Generate a detailed, structured career roadmap for an Indian student with the following profile:
  - Current Level: ${data.currentClass}
  - Stream: ${data.stream}
  - Interests: ${data.interests.join(", ")}
  - Budget: ${data.budget}
  - Location: ${data.location}
  - Language: ${data.language}
  - Goal: ${data.timeline}
  - Existing Skills: ${data.skills}
  - Status: ${data.isConfused ? "The student is confused and needs extra clarity" : "Has clear intent"}

  System Instruction:
  You are a structured career roadmap engine.
  Return ONLY valid JSON.
  Do not return text outside JSON.
  Make explanations simple for students from non-educated backgrounds.
  Include Indian government options (like SSC, UPSC, State Level).
  Include low-cost options (Polytechnics, ITIs, Distance learning).
  Always include backup plans.
  Ensure the response is in ${data.language}. If not English, translate technical terms properly.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: SCHEMA,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    return JSON.parse(text) as AIResponse;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};
