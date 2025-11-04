import React from 'react';
import type { ImageFile } from '../types';
import { generateSvgFromPrompt } from '../services/geminiService';


const ImageCard: React.FC<{ image: ImageFile; title: string; isDownloadable?: boolean }> = ({ image, title, isDownloadable = false }) => {
  const [isGeneratingSvg, setIsGeneratingSvg] = React.useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.dataUrl;
    const filename = title.replace(/[^a-z0-9]/gi, '_').toLowerCase().substring(0, 30) || 'generated_image';
    link.download = `${filename}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSvgGenerate = async () => {
    const promptToUse = image.basePrompt || image.prompt;
    if (!promptToUse) {
      alert("Cannot generate SVG without a base prompt.");
      return;
    }
    setIsGeneratingSvg(true);
    try {
      const svgCode = await generateSvgFromPrompt(promptToUse);
      const blob = new Blob([svgCode], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const filename = title.replace(/[^a-z0-9]/gi, '_').toLowerCase().substring(0, 30) || 'generated_image';
      link.download = `${filename}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("SVG Generation failed:", error);
      alert(error instanceof Error ? error.message : "An unknown error occurred during SVG generation.");
    } finally {
      setIsGeneratingSvg(false);
    }
  };
    
  return (
    <div className="relative group bg-gray-900/50 rounded-xl overflow-hidden border border-gray-700">
      <img src={image.dataUrl} alt={title} className="w-full h-auto object-cover aspect-square" />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
         <h4 className="font-bold text-white text-sm truncate">{title}</h4>
         <div className="flex items-center gap-2 mt-2">
            {isDownloadable && (
              <button onClick={handleDownload} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-3 py-1.5 rounded-md transition-colors text-center">
                Download PNG
              </button>
            )}
            {image.basePrompt && (
               <button 
                  onClick={handleSvgGenerate}
                  disabled={isGeneratingSvg}
                  className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-3 py-1.5 rounded-md transition-colors text-center disabled:bg-purple-900/50"
                >
                {isGeneratingSvg ? '...' : 'Generate SVG'}
              </button>
            )}
         </div>
      </div>
    </div>
  );
};

const Spinner: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => {
    const sizeClasses = size === 'sm' ? 'h-5 w-5' : 'h-10 w-10';
    return (
        <svg className={`animate-spin text-indigo-400 ${sizeClasses}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    );
}

const Placeholder = () => (
    <div className="text-center text-gray-500 h-full flex flex-col items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="mt-2">Your results will appear here.</p>
    </div>
);

interface ResultDisplayProps {
  originalImage: ImageFile | null;
  baseGeneratedImage: ImageFile | null;
  styledVariations: ImageFile[];
  isLoadingBase: boolean;
  isLoadingStyles: boolean;
  mode: 'edit' | 'generate';
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ 
  originalImage, 
  baseGeneratedImage, 
  styledVariations, 
  isLoadingBase, 
  isLoadingStyles, 
  mode 
}) => {
  
  const hasBaseImage = (mode === 'edit' && originalImage) || (mode === 'generate' && baseGeneratedImage);
  const hasAnyResults = hasBaseImage || styledVariations.length > 0;
  const showStyledVariationsSection = styledVariations.length > 0 || isLoadingStyles;

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl min-h-[300px] flex flex-col">
      <h2 className="text-xl font-semibold text-gray-200 mb-4">4. Result</h2>
      <div className="flex-grow">
        {!isLoadingBase && !hasAnyResults && <Placeholder />}

        <div className="grid grid-cols-1 gap-8">
            {mode === 'edit' && originalImage && (
                <div>
                    <h3 className="text-lg font-medium text-gray-400 mb-2">Original Image</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <ImageCard image={originalImage} title={originalImage.name} />
                    </div>
                </div>
            )}
            
            {mode === 'generate' && (isLoadingBase || baseGeneratedImage) && (
                 <div>
                    <h3 className="text-lg font-medium text-gray-400 mb-2">Generated Base Image</h3>
                     {isLoadingBase ? (
                        <div className="w-full h-full bg-gray-900/50 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-600 min-h-[250px] p-4">
                            <Spinner />
                            <p className="mt-4 text-gray-400">Generating your masterpiece...</p>
                        </div>
                     ) : baseGeneratedImage && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <ImageCard image={baseGeneratedImage} title="Base Image" isDownloadable />
                        </div>
                     )}
                </div>
            )}
            
            {showStyledVariationsSection && (
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-medium text-gray-400">Styled Variations</h3>
                        {isLoadingStyles && <Spinner size="sm" />}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {styledVariations.map((img, index) => (
                           <ImageCard key={index} image={img} title={img.name} isDownloadable />
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};