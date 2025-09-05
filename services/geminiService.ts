
import { GoogleGenAI, Type } from "@google/genai";
import { StoryPart, GameResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    scene: {
      type: Type.STRING,
      description: 'A detailed, atmospheric description of the initial scene and environment. Should be one paragraph.',
    },
    character: {
      type: Type.STRING,
      description: 'A brief description of the player character, including their name and a key trait. Should be one sentence.',
    },
    situation: {
      type: Type.STRING,
      description: 'The immediate situation or problem the character is facing. This should be engaging and present a clear challenge or question. Should be one or two sentences.',
    },
    choices: {
      type: Type.ARRAY,
      description: 'An array of 3-4 distinct, actionable choices for the player to make.',
      items: { type: Type.STRING },
    },
  },
  required: ["scene", "character", "situation", "choices"],
};

const continuationSchema = {
  type: Type.OBJECT,
  properties: {
    scene: {
        type: Type.STRING,
        description: 'This should be an empty string. Do not repeat the scene.',
    },
    character: {
        type: Type.STRING,
        description: 'This should be an empty string. Do not repeat the character description.',
    },
    situation: {
      type: Type.STRING,
      description: 'The outcome of the player\'s action and the new situation they find themselves in. This should be one or two paragraphs.',
    },
    choices: {
      type: Type.ARRAY,
      description: 'An array of 3-4 new, distinct, actionable choices relevant to the new situation.',
      items: { type: Type.STRING },
    },
  },
  required: ["situation", "choices"],
};


const generateContent = async <T,>(prompt: string, schema: object): Promise<T> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as T;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("The AI failed to respond. Please check your connection or API key.");
  }
};

export const startGame = async (genre: string): Promise<GameResponse> => {
  const prompt = `
    You are a creative and engaging text adventure game master.
    Create the beginning of a new adventure in the ${genre} genre.
    Provide a compelling opening scene, a character for the player, a starting situation, and four distinct choices.
    Do not include any introductory text like "Here is your adventure". Respond ONLY with the JSON object.
  `;
  return generateContent<GameResponse>(prompt, responseSchema);
};

export const nextStep = async (history: StoryPart[], action: string): Promise<GameResponse> => {
  const formattedHistory = history.map(part => `${part.type === 'player' ? 'I chose to' : 'The story unfolded'}: ${part.text}`).join('\n\n');
  
  const prompt = `
    You are a creative and engaging text adventure game master.
    Continue the story based on the history and the player's latest action.
    Describe the outcome and the new situation, then provide four new, distinct choices.
    Do not repeat information from the history.
    The player's action was: "${action}".

    Here is the story so far:
    ${formattedHistory}

    Now, continue the story. Respond ONLY with the JSON object.
  `;
  return generateContent<GameResponse>(prompt, continuationSchema);
};
