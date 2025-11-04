import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { StyleSelector } from './components/StyleSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { editImage, generateImage } from './services/geminiService';
import { IMAGE_STYLES } from './constants';
import type { ImageFile, Style } from './types';

type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | 'custom';
type SupportedAspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

interface SelectedStyleState {
  id: string;
  params: Record<string, any>;
}

const DEFAULT_GENERATION_PROMPT = "High resolution, 2K, 4K, 8K, clear, good lighting, detailed, extremely detailed, sharp focus, intricate, beautiful nature or animal or bird or human, realistic+++, complementary colors, high quality, hyper detailed, masterpiece, best quality, artstation, stunning";

const findClosestAspectRatio = (width: number, height: number): SupportedAspectRatio => {
    const targetRatio = width / height;
    const supportedRatios: { [key in SupportedAspectRatio]: number } = {
        '1:1': 1,
        '16:9': 16 / 9,
        '9:16': 9 / 16,
        '4:3': 4 / 3,
        '3:4': 3 / 4,
    };

    let closestRatio: SupportedAspectRatio = '1:1';
    let minDifference = Infinity;

    for (const ratioKey in supportedRatios) {
        const key = ratioKey as SupportedAspectRatio;
        const ratioValue = supportedRatios[key];
        const difference = Math.abs(targetRatio - ratioValue);
        if (difference < minDifference) {
            minDifference = difference;
            closestRatio = key;
        }
    }
    return closestRatio;
}

function App() {
  const [mode, setMode] = useState<'edit' | 'generate'>('edit');
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [baseGeneratedImage, setBaseGeneratedImage] = useState<ImageFile | null>(null);
  const [styledVariations, setStyledVariations] = useState<ImageFile[]>([]);
  const [textPrompt, setTextPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [customAspectRatio, setCustomAspectRatio] = useState({ width: 16, height: 9 });
  const [selectedStyles, setSelectedStyles] = useState<SelectedStyleState[]>([]);
  const [customStyles, setCustomStyles] = useState<Style[]>([]);
  
  const [isLoadingBase, setIsLoadingBase] = useState(false);
  const [isLoadingStyles, setIsLoadingStyles] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pinnedStyles, setPinnedStyles] = useState<string[]>(() => {
    try {
        const storedPins = localStorage.getItem('pinnedStyles');
        return storedPins ? JSON.parse(storedPins) : [];
    } catch (error) {
        console.error("Could not parse pinned styles from localStorage", error);
        return [];
    }
  });

  useEffect(() => {
    try {
        localStorage.setItem('pinnedStyles', JSON.stringify(pinnedStyles));
    } catch (error) {
        console.error("Could not save pinned styles to localStorage", error);
    }
  }, [pinnedStyles]);

  const handlePinToggle = (styleId: string) => {
    setPinnedStyles(prev => {
        const isPinned = prev.includes(styleId);
        if (isPinned) {
            return prev.filter(id => id !== styleId);
        } else {
            return [...prev, styleId];
        }
    });
  };

  const handleImageReady = (image: ImageFile | null) => {
    setOriginalImage(image);
    setStyledVariations([]); // Clear previous variations when a new image is uploaded
    setError(null);
  };
  
  const handleTextPromptChange = (prompt: string) => {
    setTextPrompt(prompt);
  };

  const handleModeChange = (newMode: 'edit' | 'generate') => {
    setMode(newMode);
    setOriginalImage(null);
    setBaseGeneratedImage(null);
    setStyledVariations([]);
    setTextPrompt(newMode === 'generate' ? DEFAULT_GENERATION_PROMPT : '');
    setError(null);
  };

  const handleStyleToggle = (styleId: string) => {
    setSelectedStyles(prev => {
      const existing = prev.find(s => s.id === styleId);
      if (existing) {
        return prev.filter(s => s.id !== styleId);
      } else {
        const allStyles = [...IMAGE_STYLES, ...customStyles];
        const styleInfo = allStyles.find(s => s.id === styleId);
        const defaultParams: Record<string, any> = {};
        if (styleInfo?.parameters) {
          for (const param of styleInfo.parameters) {
            defaultParams[param.id] = param.defaultValue;
          }
        }
        return [...prev, { id: styleId, params: defaultParams }];
      }
    });
  };

  const handleStyleParamChange = (styleId: string, paramId: string, value: any) => {
    setSelectedStyles(prev => 
      prev.map(s => 
        s.id === styleId 
          ? { ...s, params: { ...s.params, [paramId]: value } } 
          : s
      )
    );
  };

  const handleAddCustomStyle = (prompt: string) => {
    const newStyle: Style = {
      id: `custom-${Date.now()}`,
      name: `Custom Style`,
      prompt: prompt,
      description: `Custom user prompt.`,
      isCustom: true,
    };
    setCustomStyles(prev => [...prev, newStyle]);
    setSelectedStyles(prev => [...prev, { id: newStyle.id, params: {} }]);
  };

  const handleGenerateBaseImage = async () => {
    if (!textPrompt.trim()) {
      setError("Please enter a text prompt.");
      return;
    }
    setError(null);
    setIsLoadingBase(true);
    setBaseGeneratedImage(null);
    setStyledVariations([]); // New base image, clear old variations

    try {
      let ratioToSend: SupportedAspectRatio;
      if (aspectRatio === 'custom') {
        const { width, height } = customAspectRatio;
        ratioToSend = findClosestAspectRatio(width, height);
      } else {
        ratioToSend = aspectRatio;
      }
      
      const newImage = await generateImage(textPrompt, ratioToSend);
      setBaseGeneratedImage(newImage);
    } catch (err) {
      console.error("Base image generation failed:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during image generation.");
    } finally {
      setIsLoadingBase(false);
    }
  };

  const handleApplyStyles = async () => {
    setError(null);
    const baseImage = mode === 'edit' ? originalImage : baseGeneratedImage;

    if (!baseImage) {
      setError("No base image found to apply styles to.");
      return;
    }
    if (selectedStyles.length === 0) {
      setError("Please select at least one style to apply.");
      return;
    }

    setIsLoadingStyles(true);

    const allStyles = [...IMAGE_STYLES, ...customStyles];
    
    const stylesToApply = selectedStyles.map(selected => {
      const styleInfo = allStyles.find(s => s.id === selected.id);
      if (!styleInfo) return null;

      let processedPrompt = styleInfo.prompt;
      if (styleInfo.parameters) {
        for (const param of styleInfo.parameters) {
          const value = selected.params[param.id] ?? param.defaultValue;
          processedPrompt = processedPrompt.replace(`{${param.id}}`, String(value));
        }
      }
      return { ...styleInfo, prompt: processedPrompt };
    }).filter((s): s is Style & { prompt: string } => s !== null);


    try {
      const promises = stylesToApply.map(style =>
        editImage(baseImage, style.prompt).then(image => ({
          ...image,
          name: style.name, // Use the style name for the card title
          basePrompt: mode === 'generate' ? textPrompt : undefined,
        }))
      );
      const newVariations = await Promise.all(promises);
      setStyledVariations(prev => [...prev, ...newVariations]);
      setSelectedStyles([]); // Deselect styles after applying them
    } catch (err)
     {
      console.error("Style application failed:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred while applying styles.");
    } finally {
      setIsLoadingStyles(false);
    }
  };

  const isApplyStylesDisabled = isLoadingStyles || selectedStyles.length === 0 || (mode === 'edit' && !originalImage) || (mode === 'generate' && !baseGeneratedImage);

  return (
    <div className="bg-gray-900 text-gray-200 min-h-screen font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-8">
            <ImageUploader 
              onImageReady={handleImageReady} 
              onError={setError} 
              mode={mode}
              onModeChange={handleModeChange}
              textPrompt={textPrompt}
              onTextPromptChange={handleTextPromptChange}
              onGenerateClick={handleGenerateBaseImage}
              isGenerating={isLoadingBase}
              aspectRatio={aspectRatio}
              onAspectRatioChange={setAspectRatio}
              customAspectRatio={customAspectRatio}
              onCustomAspectRatioChange={setCustomAspectRatio}
            />
            <StyleSelector 
              selectedStyles={selectedStyles}
              onStyleToggle={handleStyleToggle}
              onAddCustomStyle={handleAddCustomStyle}
              customStyles={customStyles}
              pinnedStyles={pinnedStyles}
              onPinToggle={handlePinToggle}
              onStyleParamChange={handleStyleParamChange}
            />
            <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl">
              <h2 className="text-xl font-semibold text-gray-200 mb-4">3. Apply Styles</h2>
              <p className="text-sm text-gray-400 mb-4">
                Select one or more styles above, then click the button below to apply them to your base image.
              </p>
              <button
                onClick={handleApplyStyles}
                disabled={isApplyStylesDisabled}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center"
              >
                {isLoadingStyles ? (
                   <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Applying...
                   </>
                ) : `🎨 Apply Style(s) (${selectedStyles.length})`}
              </button>
            </div>
          </div>

          <div className="md:col-span-1 lg:col-span-2 space-y-8">
            {error && 
                <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
                    <p>{error}</p>
                </div>
            }
            <ResultDisplay 
              originalImage={originalImage}
              baseGeneratedImage={baseGeneratedImage}
              styledVariations={styledVariations}
              isLoadingBase={isLoadingBase}
              isLoadingStyles={isLoadingStyles}
              mode={mode}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;