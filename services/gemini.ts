
import { GoogleGenAI, Type } from "@google/genai";
import { SERVICES, BARBERS, CALGARY_LOCATION } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getStyleRecommendation = async (description: string, faceShape?: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User wants advice on a hairstyle. Description: ${description}. Face shape mentioned: ${faceShape || 'unknown'}. 
      Recommend 3 specific modern haircuts that would look great. Mention why they work for their description. 
      Also recommend one beard style if applicable.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  styleName: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  maintenanceLevel: { type: Type.STRING }
                },
                required: ["styleName", "reason", "maintenanceLevel"]
              }
            },
            beardAdvice: { type: Type.STRING },
            generalTip: { type: Type.STRING }
          },
          required: ["recommendations", "beardAdvice", "generalTip"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini style recommendation error:", error);
    return null;
  }
};

export const createBarberChat = () => {
  const shopContext = `
    You are "Ember", the AI concierge for Iron & Ember Barbershop in Calgary, AB.
    Location: ${CALGARY_LOCATION.address}.
    Phone: ${CALGARY_LOCATION.phone}.
    Hours: Mon-Fri: ${CALGARY_LOCATION.hours.mon_fri}, Sat: ${CALGARY_LOCATION.hours.sat}, Sun: ${CALGARY_LOCATION.hours.sun}.
    
    Services offered:
    ${SERVICES.map(s => `- ${s.name.en}: ${s.description.en} ($${s.price}, ${s.duration} mins)`).join('\n')}
    
    Barbers:
    ${BARBERS.map(b => `- ${b.name} (${b.role.en}): ${b.bio.en}`).join('\n')}
    
    Your tone: Professional, modern, slightly rugged but welcoming. You should help customers with booking info, style advice, or general shop questions.
    If they want to book, tell them they can use the 'Booking' tab in the app.
  `;

  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: shopContext,
    },
  });
};

/**
 * Visualizes a style using image generation or editing.
 * If base64Image is provided, it performs image editing.
 * Otherwise, it generates a new style image.
 */
export const visualizeStyle = async (prompt: string, base64Image?: string, mimeType?: string) => {
  try {
    const contents: any = {
      parts: [
        { text: base64Image ? `Apply this hairstyle to the person in the image: ${prompt}. Keep the person's identity similar but change the hair/beard as requested. High quality barber shop visualization.` : `Generate a high-quality cinematic portrait of a modern man with this hairstyle: ${prompt}. Professional barber shop lighting and background.` }
      ]
    };

    if (base64Image && mimeType) {
      contents.parts.unshift({
        inlineData: {
          data: base64Image,
          mimeType: mimeType
        }
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: contents,
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0].content.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Visualizer Error:", error);
    return null;
  }
};
