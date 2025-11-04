import React, { useRef, useState, useCallback } from 'react';
import { processImageFile } from '../services/geminiService';
import type { ImageFile } from '../types';

type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | 'custom';

interface CustomAspectRatio {
  width: number;
  height: number;
}

interface ImageUploaderProps {
  onImageReady: (image: ImageFile | null) => void;
  onError: (message: string) => void;
  mode: 'edit' | 'generate';
  onModeChange: (mode: 'edit' | 'generate') => void;
  textPrompt: string;
  onTextPromptChange: (prompt: string) => void;
  onGenerateClick: () => void;
  isGenerating: boolean;
  aspectRatio: AspectRatio;
  onAspectRatioChange: (ratio: AspectRatio) => void;
  customAspectRatio: CustomAspectRatio;
  onCustomAspectRatioChange: React.Dispatch<React.SetStateAction<CustomAspectRatio>>;
}

const AspectRatioIcon: React.FC<{ ratio: AspectRatio }> = ({ ratio }) => {
  const commonProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as 'round',
    strokeLinejoin: 'round' as 'round',
    className: 'w-6 h-6 mx-auto mb-1',
  };
  switch (ratio) {
    case '1:1':
      return <svg {...commonProps}><rect x="4" y="4" width="16" height="16" rx="1"></rect></svg>;
    case '16:9':
      return <svg {...commonProps}><rect x="2" y="7" width="20" height="10" rx="1"></rect></svg>;
    case '9:16':
      return <svg {...commonProps}><rect x="7" y="2" width="10" height="20" rx="1"></rect></svg>;
    case '4:3':
      return <svg {...commonProps}><rect x="3" y="6" width="18" height="12" rx="1"></rect></svg>;
    case '3:4':
      return <svg {...commonProps}><rect x="6" y="3" width="12" height="18" rx="1"></rect></svg>;
    case 'custom':
        return <svg {...commonProps} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.06 9.02l.92.92L5.92 19H5v-.92l9.06-9.06M17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75z"></path></svg>;
    default:
      return null;
  }
};

const aspectRatios: { id: AspectRatio; name: string }[] = [
  { id: '1:1', name: 'Square' },
  { id: '16:9', name: 'Widescreen' },
  { id: '9:16', name: 'Portrait' },
  { id: '4:3', name: 'Landscape' },
  { id: '3:4', name: 'Tall' },
  { id: 'custom', name: 'Custom' },
];

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  onImageReady, 
  onError, 
  mode, 
  onModeChange,
  textPrompt,
  onTextPromptChange,
  onGenerateClick,
  isGenerating,
  aspectRatio,
  onAspectRatioChange,
  customAspectRatio,
  onCustomAspectRatioChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState('');
  const [isFetchingUrl, setIsFetchingUrl] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const processedImage = await processImageFile(file);
        onImageReady(processedImage);
        setUrl('');
      } catch (error) {
        console.error("Error processing file:", error);
        onError("Could not process the selected file.");
        onImageReady(null);
      }
    }
  };

  const handleUrlFetch = useCallback(async () => {
    if (!url || !url.startsWith('http')) {
      onError('Please enter a valid image URL.');
      return;
    }
    setIsFetchingUrl(true);
    onError('');
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch image. Status: ${response.status}`);
      }
      const blob = await response.blob();
      const file = new File([blob], "image_from_url", { type: blob.type });

      const processedImage = await processImageFile(file);
      onImageReady(processedImage);
    } catch (error) {
      console.error("Error fetching URL:", error);
      onError("Could not fetch image from URL. The server may be blocking the request (CORS issue). Try downloading and uploading the image manually.");
      onImageReady(null);
    } finally {
      setIsFetchingUrl(false);
    }
  }, [url, onImageReady, onError]);

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };
  
  const handleCustomRatioChange = (part: 'width' | 'height', value: string) => {
      const numValue = parseInt(value, 10);
      // Allow empty input to clear, but default to 1 if blurred empty
      if (value === '') {
          onCustomAspectRatioChange(prev => ({ ...prev, [part]: '' }));
          return;
      }
      if (!isNaN(numValue) && numValue > 0) {
        onCustomAspectRatioChange(prev => ({ ...prev, [part]: numValue }));
      }
  };

  const handleCustomRatioBlur = (part: 'width' | 'height') => {
      if (!customAspectRatio[part]) {
          onCustomAspectRatioChange(prev => ({ ...prev, [part]: 1 }));
      }
  };

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl space-y-4">
      <h2 className="text-xl font-semibold text-gray-200">1. Choose Input</h2>
      <div className="grid grid-cols-2 gap-2 bg-gray-900 p-1 rounded-lg">
        <button 
            onClick={() => onModeChange('edit')}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'edit' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
        >
            Edit Image
        </button>
        <button 
            onClick={() => onModeChange('generate')}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'generate' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
        >
            Generate from Text
        </button>
      </div>

      {mode === 'edit' ? (
        <div className="space-y-4 pt-2 animate-fade-in">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/webp"
          />
          <button
            onClick={triggerFileSelect}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            Choose a file...
          </button>
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600"></div>
            </div>
            <div className="relative bg-gray-800 px-2 text-sm text-gray-400">OR</div>
          </div>
          <div className="flex space-x-2">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleUrlFetch()}
              placeholder="Paste an image URL"
              className="flex-grow bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              disabled={isFetchingUrl}
            />
            <button 
              onClick={handleUrlFetch} 
              disabled={isFetchingUrl || !url}
              className="bg-indigo-600 text-white px-4 rounded-lg text-sm font-semibold hover:bg-indigo-500 disabled:bg-indigo-900/50 disabled:cursor-not-allowed transition-colors"
            >
              {isFetchingUrl ? '...' : 'Go'}
            </button>
          </div>
        </div>
      ) : (
        <div className="pt-2 animate-fade-in space-y-4">
            <textarea
                value={textPrompt}
                onChange={(e) => onTextPromptChange(e.target.value)}
                placeholder="Describe the image you want to create... e.g., 'A cute red panda drinking bubble tea, cinematic lighting'"
                className="w-full h-24 bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
            />
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Aspect Ratio</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio.id}
                      onClick={() => onAspectRatioChange(ratio.id)}
                      className={`flex flex-col items-center justify-center p-2 text-xs font-medium rounded-md transition-colors border-2 ${
                        aspectRatio === ratio.id
                          ? 'bg-indigo-600/30 border-indigo-500 text-white'
                          : 'text-gray-400 bg-gray-700/50 border-gray-700 hover:border-gray-500 hover:text-white'
                      }`}
                      aria-label={ratio.name}
                    >
                      <AspectRatioIcon ratio={ratio.id} />
                      {ratio.name}
                    </button>
                  ))}
                </div>
                {aspectRatio === 'custom' && (
                    <div className="mt-3 bg-gray-700/30 p-3 rounded-lg animate-fade-in">
                        <div className="flex items-center justify-center gap-2">
                            <input 
                                type="number" 
                                value={customAspectRatio.width} 
                                onChange={(e) => handleCustomRatioChange('width', e.target.value)}
                                onBlur={() => handleCustomRatioBlur('width')}
                                className="w-full bg-gray-900 border border-gray-600 rounded-md px-2 py-1.5 text-sm text-center"
                                min="1"
                             />
                             <span className="text-gray-400 font-bold">:</span>
                             <input 
                                type="number" 
                                value={customAspectRatio.height}
                                onChange={(e) => handleCustomRatioChange('height', e.target.value)}
                                onBlur={() => handleCustomRatioBlur('height')}
                                className="w-full bg-gray-900 border border-gray-600 rounded-md px-2 py-1.5 text-sm text-center"
                                min="1"
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-2 text-center">
                          Note: The final image will use the closest supported aspect ratio.
                        </p>
                    </div>
                )}
              </div>

              <div className="space-y-2 pt-4 border-t border-gray-700/50">
                  <div className="flex justify-between items-center">
                      <h3 className="text-sm font-medium text-gray-400">Image Size & Resolution</h3>
                      <span className="text-xs font-semibold text-gray-500 bg-gray-700/50 px-2 py-0.5 rounded-full">Coming Soon</span>
                  </div>
                  <p className="text-xs text-gray-500 pb-1">
                      Custom size and resolution options are not yet supported by the underlying AI model.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 opacity-50 cursor-not-allowed">
                      <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">Resolution</label>
                          <select disabled className="w-full bg-gray-900 border border-gray-600 rounded-md px-2 py-1.5 text-sm cursor-not-allowed">
                              <option>Standard</option>
                              <option>Full HD</option>
                              <option>4K</option>
                          </select>
                      </div>
                      <div className="flex items-end gap-2">
                           <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Width</label>
                              <input type="number" placeholder="1024" disabled className="w-full bg-gray-900 border border-gray-600 rounded-md px-2 py-1.5 text-sm cursor-not-allowed" />
                          </div>
                          <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Height</label>
                              <input type="number" placeholder="1024" disabled className="w-full bg-gray-900 border border-gray-600 rounded-md px-2 py-1.5 text-sm cursor-not-allowed" />
                          </div>
                      </div>
                  </div>
              </div>
            </div>
            
            <button
                onClick={onGenerateClick}
                disabled={isGenerating || !textPrompt.trim()}
                className="w-full bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center"
            >
                 {isGenerating ? (
                     <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating...
                     </>
                  ) : '✨ Generate Base Image'}
            </button>
        </div>
      )}
    </div>
  );
};
