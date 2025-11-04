export interface ImageFile {
  dataUrl: string;
  mimeType: string;
  name: string;
  prompt?: string; // The full prompt used for generation
  basePrompt?: string; // The original user prompt, before styles
  seed?: number;
}

export interface Parameter {
  id: string;
  name: string;
  type: 'number' | 'string';
  defaultValue: number | string;
  min?: number;
  max?: number;
}

export interface Style {
  id: string;
  name: string;
  prompt: string;
  description: string;
  isCustom?: boolean;
  parameters?: Parameter[];
}