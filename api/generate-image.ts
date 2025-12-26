import type { VercelRequest, VercelResponse } from '@vercel/node';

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
    // --- INTEGRATE WITH AI IMAGE GENERATION SERVICE HERE ---
    // This is the crucial part where you would integrate with an actual AI API
    // like OpenAI's DALL-E, Stability AI's Stable Diffusion, etc.
    //
    // 1. Install the SDK for your chosen AI service (e.g., `npm install openai`).
    // 2. Store your AI API key securely as an environment variable on Vercel.
    //    (e.g., `process.env.OPENAI_API_KEY`)
    // 3. Make the API call using the SDK.

    console.log(`Backend received prompt: "${prompt}"`);

    // Simulate an API call delay (e.g., 2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // For demonstration, we'll return a placeholder image URL.
    // In a real scenario, `imageUrl` would come from the AI service's response.
    const imageUrl = `https://via.placeholder.com/512x512?text=${encodeURIComponent(prompt.substring(0, 50) + (prompt.length > 50 ? '...' : ''))}`;

    return response.status(200).json({ imageUrl });

  } catch (error: any) {
    console.error('Error generating image in Vercel Function:', error);
    return response.status(500).json({ message: 'Failed to generate image', error: error.message });
  }
}