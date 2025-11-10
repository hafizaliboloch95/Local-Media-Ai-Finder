import { GoogleGenAI, GenerateContentParameters, GenerateContentResponse } from '@google/genai';
import { Directory } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const findDirectories = async (
  niche: string,
  location: string
): Promise<{ directories: Directory[] }> => {
  
  const locationText = location ? ` in or relevant to ${location}` : '';
  const prompt = `
    You are an expert market researcher using Google Search. Find a comprehensive list of online local media directories, industry-specific blogs, and news sites relevant to the "${niche}" industry${locationText}.

    Your response MUST be a JSON array of objects, where each object represents a media directory and strictly follows this schema:
    {
      "directory_name": "string",
      "url": "string",
      "description": "string (one-sentence description)",
      "type": "'Business Directory' | 'Blog' | 'News' | 'Review Site' | 'Forum' | 'Listing' | 'Other'",
      "city": "string | null",
      "state": "string | null",
      "country": "string | null",
      "relevance_score": "number (0.0 to 1.0)",
      "geo_accuracy": "number (0.0 to 1.0)",
      "traffic_rank": "number | null"
    }

    Do not include any introductory text, comments, or markdown formatting like \`\`\`json. The entire response must be only the raw JSON array.

    For each directory:
    - 'relevance_score' should reflect how closely it matches the niche "${niche}".
    - 'geo_accuracy' should reflect how well it matches the location "${locationText}". If no location is provided, this can be 0.
    - 'traffic_rank' should be an estimated integer value of the site's popularity. If unknown, it must be null.
  `;
  
  const request: GenerateContentParameters = {
    contents: prompt,
    model: 'gemini-2.5-pro',
    config: {
      tools: [{ googleSearch: {} }],
    }
  };

  try {
    const response: GenerateContentResponse = await ai.models.generateContent(request);
    let text = response.text.trim();

    // Clean potential markdown fences from the response
    if (text.startsWith('```json')) {
      text = text.slice(7, -3).trim();
    } else if (text.startsWith('```')) {
       text = text.slice(3, -3).trim();
    }
    
    let directories: Directory[] = [];
    try {
      directories = JSON.parse(text);
    } catch(e) {
      console.error("Failed to parse JSON response:", text);
      throw new Error("The response from the AI was not valid JSON. Please try again.");
    }
    
    return { directories };
  } catch(e) {
    console.error("Gemini API call failed:", e);
    const error = e as Error;
    throw new Error(`Failed to get response from Gemini API: ${error.message}`);
  }
};

export const getAiInsights = async (
  directories: Directory[],
  niche: string,
  location: string
): Promise<string> => {
  const locationText = location ? ` in ${location}` : '';
  const prompt = `
    As a marketing expert, analyze the following JSON list of media directories found for the niche "${niche}"${locationText}.
    The user wants to know the best opportunities.
    
    Based on the data provided, which includes relevance, location accuracy, and traffic rank (lower is better), provide a brief, actionable analysis.
    
    Your analysis should:
    1.  Identify the top 2-3 most promising directories and explain WHY they are good choices.
    2.  Mention any notable patterns or gaps you see (e.g., "many blogs but few business directories," or "strong national presence but weak local options").
    3.  Conclude with a single, strategic recommendation.
    
    Keep the entire response concise and easy to read (around 150 words). Do not repeat the JSON data.
    
    JSON Data:
    ${JSON.stringify(directories.slice(0, 20))}
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt
    });
    return response.text;
  } catch (e) {
    console.error("Gemini API call for insights failed:", e);
    const error = e as Error;
    throw new Error(`Failed to generate AI insights: ${error.message}`);
  }
};