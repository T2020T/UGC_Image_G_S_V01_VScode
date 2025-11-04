import React, { useState, useMemo } from 'react';
import { IMAGE_STYLES } from '../constants';
import type { Style } from '../types';

interface SelectedStyleState {
  id: string;
  params: Record<string, any>;
}

interface StyleSelectorProps {
  selectedStyles: SelectedStyleState[];
  onStyleToggle: (styleId: string) => void;
  onAddCustomStyle: (prompt: string) => void;
  customStyles: Style[];
  pinnedStyles: string[];
  onPinToggle: (styleId:string) => void;
  onStyleParamChange: (styleId: string, paramId: string, value: any) => void;
}

const utilityIds = ['remove-bg', 'silhouette'];

export const StyleSelector: React.FC<StyleSelectorProps> = ({ 
  selectedStyles, 
  onStyleToggle, 
  onAddCustomStyle, 
  customStyles,
  pinnedStyles,
  onPinToggle,
  onStyleParamChange
}) => {
  const [customPrompt, setCustomPrompt] = useState('');

  const handleAddClick = () => {
    if (customPrompt.trim()) {
      onAddCustomStyle(customPrompt.trim());
      setCustomPrompt('');
    }
  };

  const allStyles = [...IMAGE_STYLES, ...customStyles];

  const sortedStyles = useMemo(() => {
    const utilityStyles: Style[] = [];
    const pinned: Style[] = [];
    const unpinned: Style[] = [];
    
    // First, pull out utility styles in the correct order
    for (const id of utilityIds) {
        const style = allStyles.find(s => s.id === id);
        if (style) {
            utilityStyles.push(style);
        }
    }
    
    for (const style of allStyles) {
        if (utilityIds.includes(style.id)) continue; // Skip utility styles
        if (pinnedStyles.includes(style.id)) {
            pinned.push(style);
        } else {
            unpinned.push(style);
        }
    }

    pinned.sort((a, b) => a.name.localeCompare(b.name));
    
    return [...utilityStyles, ...pinned, ...unpinned];
    
  }, [allStyles, pinnedStyles]);

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl">
      <h2 className="text-xl font-semibold text-gray-200 mb-4">2. Select Styles</h2>
      <div className="max-h-96 overflow-y-auto pr-2">
        <div className="grid grid-cols-2 gap-3">
          {sortedStyles.map(style => {
            const isSelected = selectedStyles.some(s => s.id === style.id);
            const selectedStyleData = selectedStyles.find(s => s.id === style.id);

            return (
              <div
                key={style.id}
                className={`p-3 rounded-lg text-left transition-all duration-200 border-2 relative group flex flex-col ${
                  isSelected
                    ? 'bg-indigo-600/30 border-indigo-500 text-white'
                    : 'bg-gray-700/50 border-gray-700 hover:border-gray-500 text-gray-300'
                }`}
              >
                <div onClick={() => onStyleToggle(style.id)} className="cursor-pointer">
                  {/* Pin Button */}
                  {!utilityIds.includes(style.id) && !style.isCustom && (
                    <button 
                      onClick={(e) => {
                          e.stopPropagation();
                          onPinToggle(style.id);
                      }}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full hover:bg-gray-600/50 transition-colors z-10 opacity-0 group-hover:opacity-100 focus:opacity-100"
                      aria-label={pinnedStyles.includes(style.id) ? 'Unpin style' : 'Pin style'}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 ${pinnedStyles.includes(style.id) ? 'text-indigo-400' : 'text-gray-500 hover:text-gray-300'}`}>
                          <path fillRule="evenodd" d="M10 1a.75.75 0 0 1 .75.75v3.313c0 .262.064.515.188.74l4.46 8.92a.75.75 0 0 1-1.336.668l-4.46-8.92a.75.75 0 0 0-.188-.74V1.75A.75.75 0 0 1 10 1Zm-1.5 0a.75.75 0 0 0-.75.75v3.313c0 .262-.064.515-.188.74l-4.46 8.92a.75.75 0 1 0 1.336.668l4.46-8.92a.75.75 0 0 1 .188-.74V1.75a.75.75 0 0 0-.75-.75Z" clipRule="evenodd" />
                      </svg>
                    </button>
                  )}

                  {style.isCustom && <span className="absolute top-1 right-1 text-[10px] bg-purple-500 text-white px-1.5 py-0.5 rounded-full font-semibold">CUSTOM</span>}
                  
                  <p className="font-semibold text-sm pr-6">{style.name}</p>
                  <p className="text-xs text-gray-400 truncate">{style.isCustom ? `"${style.prompt}"` : style.description}</p>
                </div>

                {isSelected && style.parameters && (
                  <div className="mt-3 pt-3 border-t border-indigo-500/30 space-y-2 animate-fade-in" onClick={(e) => e.stopPropagation()}>
                    {style.parameters.map(param => (
                      <div key={param.id}>
                        <label htmlFor={`${style.id}-${param.id}`} className="text-xs font-medium text-gray-300 flex justify-between items-center">
                          <span>{param.name}</span>
                          {param.type === 'number' && <span className="text-gray-400 font-mono bg-gray-900/50 px-1.5 py-0.5 rounded">{selectedStyleData?.params[param.id]}</span>}
                        </label>
                        {param.type === 'number' && (
                          <input
                            id={`${style.id}-${param.id}`}
                            type="range"
                            min={param.min}
                            max={param.max}
                            value={selectedStyleData?.params[param.id] || param.defaultValue}
                            onChange={(e) => {
                              onStyleParamChange(style.id, param.id, parseInt(e.target.value, 10));
                            }}
                            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer mt-1 accent-indigo-400"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
       <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-300 mb-2">Add Custom Style</h3>
        <div className="flex space-x-2">
            <input
                type="text"
                value={customPrompt}
                onChange={e => setCustomPrompt(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddClick()}
                placeholder="e.g., in the style of Picasso"
                className="flex-grow bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            />
            <button
                onClick={handleAddClick}
                className="bg-purple-600 text-white px-4 rounded-lg text-sm font-semibold hover:bg-purple-500 disabled:bg-purple-900/50 disabled:cursor-not-allowed transition-colors"
                disabled={!customPrompt.trim()}
            >
                Add
            </button>
        </div>
      </div>
    </div>
  );
};