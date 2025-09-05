
import React, { useState } from 'react';
import { Genre } from '../types';
import { RestartIcon } from './Icons';

interface GenreSelectorProps {
  genres: Genre[];
  onSelectGenre: (genre: Genre) => void;
  isLoading: boolean;
  error: string | null;
  onRestart: () => void;
}

const GenreSelector: React.FC<GenreSelectorProps> = ({ genres, onSelectGenre, isLoading, error, onRestart }) => {
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);

  const handleSelect = (genre: Genre) => {
    setSelectedGenre(genre);
    onSelectGenre(genre);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2 tracking-wide">Gemini Adventure</h1>
      <p className="text-lg text-gray-400 mb-8 max-w-md">Choose a genre to begin your AI-powered journey. Every story is unique.</p>
      
      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative mb-6 w-full max-w-md" role="alert">
          <strong className="font-bold">An error occurred: </strong>
          <span className="block sm:inline">{error}</span>
          <button onClick={onRestart} className="absolute top-0 bottom-0 right-0 px-4 py-3" aria-label="Close">
             <RestartIcon className="h-5 w-5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => handleSelect(genre)}
            disabled={isLoading}
            className="group relative p-6 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-indigo-600/30 hover:border-indigo-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-left"
          >
            <div className="flex items-center mb-2">
              <span className="text-2xl mr-3">{genre.emoji}</span>
              <h2 className="text-xl font-semibold text-white">{genre.name}</h2>
            </div>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{genre.description}</p>
            {isLoading && selectedGenre?.id === genre.id && (
              <div className="absolute inset-0 bg-gray-900/70 flex items-center justify-center rounded-lg">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GenreSelector;
