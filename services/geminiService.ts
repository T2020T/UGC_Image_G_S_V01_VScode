import { GoogleGenAI, Modality } from "@google/genai";
import type { ImageFile } from '../types';

// Assumes API_KEY is set in the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
const imageEditModel = 'gemini-2.5-flash-image';
const imageGenerateModel = 'imagen-4.0-generate-001';
const textModel = 'gemini-2.5-flash';

// Helper to convert Blob to Base64
const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                // remove the data URL prefix
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error("Failed to read blob as base64 string."));
            }
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

export const processImageFile = async (file: File): Promise<ImageFile> => {
  const dataUrl = URL.createObjectURL(file);
  return {
    dataUrl,
    mimeType: file.type,
    name: file.name,
  };
};

// Used for image editing (image + text prompt)
const runImageEditing = async (
  prompt: string, 
  originalImage: { data: string; mimeType: string },
  seed?: number
): Promise<ImageFile> => {

  const parts: ({text: string} | {inlineData: {data: string, mimeType: string}})[] = [{ text: prompt }];
  parts.unshift({
    inlineData: {
      data: originalImage.data,
      mimeType: originalImage.mimeType,
    },
  });

  const config: { responseModalities: Modality[], seed?: number, temperature?: number } = {
    responseModalities: [Modality.IMAGE],
  };

  if (seed) {
    config.seed = seed;
    config.temperature = 0;
  }

  const response = await ai.models.generateContent({
    model: imageEditModel,
    contents: { parts },
    config: config,
  });

  for (const part of response.candidates?.[0]?.content.parts ?? []) {
    if (part.inlineData) {
      const base64ImageBytes: string = part.inlineData.data;
      const imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      return {
          dataUrl: imageUrl,
          mimeType: part.inlineData.mimeType,
          name: prompt,
          prompt: prompt,
      };
    }
  }

  throw new Error("No image was generated. Please try again.");
};

export const editImage = async (originalImage: ImageFile, stylePrompt: string, seed?: number): Promise<ImageFile> => {
    const response = await fetch(originalImage.dataUrl);
    const blob = await response.blob();
    const base64Data = await blobToBase64(blob);

    const fullPrompt = stylePrompt;

    return runImageEditing(fullPrompt, {
        data: base64Data,
        mimeType: originalImage.mimeType,
    }, seed);
};

export const generateImage = async (
    textPrompt: string,
    aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4' = '1:1',
    seed?: number
): Promise<ImageFile> => {
    const config: {
        numberOfImages: number;
        outputMimeType: string;
        aspectRatio: string;
        seed?: number;
    } = {
        numberOfImages: 1,
        outputMimeType: 'image/png',
        aspectRatio: aspectRatio,
    };

    if (seed) {
        config.seed = seed;
    }

    const response = await ai.models.generateImages({
        model: imageGenerateModel,
        prompt: textPrompt,
        config: config,
    });
    
    if (response.generatedImages && response.generatedImages.length > 0) {
        const imageData = response.generatedImages[0];
        if (imageData.image.imageBytes) {
             const base64ImageBytes: string = imageData.image.imageBytes;
             const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
             return {
                 dataUrl: imageUrl,
                 mimeType: 'image/png',
                 name: textPrompt,
                 prompt: textPrompt,
                 basePrompt: textPrompt,
                 seed: imageData.seed,
             };
        }
    }

    throw new Error("No image was generated. Please try again.");
};

export const generateSvgFromPrompt = async (prompt: string): Promise<string> => {
  const fullPrompt = `Create a high-quality, detailed SVG vector graphic based on the following creative brief. The SVG should be a faithful artistic interpretation of the brief, capturing the mood, objects, and style described.
        
Creative Brief: "${prompt}"

Instructions:
- Output ONLY the raw SVG code.
- Do not include any explanatory text, markdown code blocks (like \`\`\`svg), or any characters before the opening <svg> tag or after the closing </svg> tag.
- The SVG should be well-structured and self-contained.
- Use clean paths and shapes.`;
  
  const response = await ai.models.generateContent({
    model: textModel,
    contents: fullPrompt,
  });

  let svgCode = response.text.trim();
  
  // Clean up potential markdown code blocks
  if (svgCode.startsWith('```svg')) {
    svgCode = svgCode.substring(5);
  } else if (svgCode.startsWith('```')) {
    svgCode = svgCode.substring(3);
  }
  if (svgCode.endsWith('```')) {
    svgCode = svgCode.slice(0, -3);
  }

  if (!svgCode.startsWith('<svg')) {
    throw new Error("Generated content is not a valid SVG.");
  }

  return svgCode.trim();
};