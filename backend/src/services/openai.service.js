import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateThumbnailPrompt = async ({ title, category, style }) => {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are an expert YouTube thumbnail strategist and visual designer. You create high CTR thumbnail prompts.",
      },
      {
        role: "user",
        content: `
Create a detailed AI image prompt for a YouTube thumbnail.

Video Title: ${title}
Category: ${category}
Style: ${style}

Requirements:
- 16:9 YouTube thumbnail composition
- bold, eye-catching, high contrast
- professional lighting
- clear main subject
- modern YouTube creator style
- no spelling mistakes
- avoid too much text
- make it clickable and premium
- describe colors, subject, emotion, background, and layout clearly
`,
      },
    ],
  });

  return response.choices[0].message.content;
};

export const generateThumbnailImage = async (prompt) => {
  const imageResponse = await client.images.generate({
    model: "gpt-image-1",
    prompt,
    size: "1536x864",
  });

  return imageResponse.data[0].b64_json;
};

export default client;
