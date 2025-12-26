import type { VercelRequest, VercelResponse } from '@vercel/node';
import OpenAI from 'openai';

// Initialize OpenAI client with API key from environment variables
// IMPORTANT: You MUST set OPENAI_API_KEY as an environment variable in Vercel.
// Go to your Vercel project settings -> Environment Variables.
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function (request: VercelRequest, response: VercelResponse) {
  // Ensure only POST requests are accepted
  if (request.method !== 'POST') {
    return response.status(405).json({ message: 'Method Not Allowed' });
  }

  const { prompt } = request.body;

  // Validate the prompt
  if (!prompt) {
    return response.status(400).json({ message: 'Prompt is required' });
  }

  try {
    // Make the API call to OpenAI's DALL-E 3
    const image = await openai.images.generate({
      model: "dall-e-3", // Specify DALL-E 3 model
      prompt: prompt,
      n: 1, // Generate 1 image
      size: "1024x1024", // Image size
    });

    const imageUrl = image.data[0].url; // Extract the URL of the generated image

    if (!imageUrl) {
      throw new Error("No image URL received from OpenAI.");
    }

    return response.status(200).json({ imageUrl });

  } catch (error: any) {
    console.error('Error generating image with OpenAI:', error);
    // Provide more specific error messages if possible
    if (error.response && error.response.data) {
      return response.status(error.response.status).json({ 
        message: 'Failed to generate image from AI service.', 
        error: error.response.data.error.message 
      });
    }
    return response.status(500).json({ message: 'Failed to generate image', error: error.message });
  }
}