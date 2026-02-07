import { GoogleGenAI, Type } from "@google/genai";
import { DietRecommendation } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Generates diet recommendations based on mood and cravings.
 */
export const getMoodFoodRecommendation = async (
  mood: string,
  craving: string,
  prepType: string,
  timeOfDay: string
): Promise<DietRecommendation[]> => {
  try {
    const prompt = `
      Act as a professional nutritionist for the "Mood Food" app.
      The user is feeling "${mood}", is currently craving "${craving}", prefers "${prepType}" food, and it is currently "${timeOfDay}".
      
      Suggest 3 healthy alternatives that satisfy this craving but offer better nutritional value.
      Focus on "Mood Food" - food that helps regulate emotions (e.g., magnesium for stress, natural sugars for energy).
      
      Return a JSON array of objects.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              suggestionName: { type: Type.STRING },
              description: { type: Type.STRING },
              nutritionalBenefits: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              preparationTime: { type: Type.STRING }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as DietRecommendation[];
  } catch (error) {
    console.error("Error fetching diet recommendations:", error);
    return [];
  }
};

/**
 * Transcribes audio using Gemini Flash.
 */
export const transcribeAudio = async (base64Audio: string, mimeType: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Audio
            }
          },
          {
            text: "Please transcribe the following audio accurately. If the audio contains food or diet related questions, please answer them briefly after the transcription."
          }
        ]
      }
    });
    return response.text || "Could not transcribe audio.";
  } catch (error) {
    console.error("Transcription error:", error);
    return "Error occurred during transcription.";
  }
};

/**
 * Analyzes video using Gemini Pro.
 */
export const analyzeVideo = async (base64Video: string, mimeType: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Video
            }
          },
          {
            text: "Analyze this video. If it shows food, identify the ingredients and estimate the nutritional value. If it shows a person, describe their activity. Provide a summary useful for a diet and health app."
          }
        ]
      }
    });
    return response.text || "Could not analyze video.";
  } catch (error) {
    console.error("Video analysis error:", error);
    return "Error occurred during video analysis.";
  }
};