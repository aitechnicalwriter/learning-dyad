"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("/placeholder.svg"); // Placeholder image
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      showError("Please enter a prompt to generate an image.");
      return;
    }

    setIsLoading(true);
    const loadingToastId = showLoading("Generating your image...");

    try {
      // In a real application, you would make an API call to your backend here.
      // The backend would then call an AI image generation service (e.g., DALL-E, Stable Diffusion).
      // For this example, we'll simulate an API call.

      console.log("Sending prompt to backend:", prompt);

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Simulate a successful response with a new placeholder image
      // Replace this with the actual image URL from your backend
      const generatedImage = "https://via.placeholder.com/512x512?text=Generated+Image"; 
      setImageUrl(generatedImage);
      showSuccess("Image generated successfully!");

    } catch (error) {
      console.error("Error generating image:", error);
      showError("Failed to generate image. Please try again.");
      setImageUrl("/placeholder.svg"); // Reset to placeholder on error
    } finally {
      dismissToast(loadingToastId);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">AI Image Generator</CardTitle>
          <CardDescription className="text-center mt-2">
            Enter a descriptive prompt and let AI create an image for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prompt">Image Prompt</Label>
            <Input
              id="prompt"
              placeholder="A futuristic city at sunset, cyberpunk style, highly detailed"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
              onKeyPress={(e) => {
                if (e.key === "Enter" && !isLoading) {
                  handleGenerateImage();
                }
              }}
            />
          </div>
          <Button
            onClick={handleGenerateImage}
            className="w-full py-2 text-lg"
            disabled={isLoading || !prompt.trim()}
          >
            {isLoading ? "Generating..." : "Generate Image"}
          </Button>
          <div className="flex justify-center items-center bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden border border-gray-200 dark:border-gray-700 p-2">
            {isLoading ? (
              <div className="w-96 h-96 flex items-center justify-center text-gray-500 dark:text-gray-400">
                <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            ) : (
              <img
                src={imageUrl}
                alt="Generated Image"
                className="max-w-full h-auto rounded-md object-contain"
                style={{ maxHeight: "512px", maxWidth: "512px" }}
              />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ImageGenerator;