
import React, { useState, useRef, useEffect } from 'react';
import { StoryPart } from '../types';
import LoadingSpinner from './LoadingSpinner';
import { SendIcon, RestartIcon } from './Icons';

interface GameScreenProps {
  storyHistory: StoryPart[];
  choices: string[];
  isLoading: boolean;
  onPlayerAction: (action: string) => void;
  onRestart: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ storyHistory, choices, isLoading, onPlayerAction, onRestart }) => {
  const [inputValue, setInputValue] = useState('');
  const storyEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    storyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [storyHistory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onPlayerAction(inputValue.trim());
      setInputValue('');
    }
  };
  
  const handleChoiceClick = (choice: string) => {
    if (!isLoading) {
      onPlayerAction(choice);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-screen">
      <header className="flex-shrink-0 p-4 border-b border-gray-700/50 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">Your Adventure</h1>
        <button 
          onClick={onRestart}
          className="p-2 rounded-md text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
          aria-label="Restart Game"
        >
          <RestartIcon className="h-5 w-5"/>
        </button>
      </header>

      <main className="flex-grow overflow-y-auto p-6 space-y-6 font-serif">
        {storyHistory.map((part, index) => (
          <div key={index} className={`animate-fade-in ${part.type === 'player' ? 'text-right' : 'text-left'}`}>
            {part.type === 'player' ? (
              <p className="inline-block bg-indigo-600/80 text-white rounded-lg px-4 py-2 max-w-xl shadow-md">
                <span className="font-sans font-semibold text-sm block text-indigo-200 mb-1">You decided to:</span>
                {part.text}
              </p>
            ) : (
              <p className="text-gray-300 leading-relaxed max-w-xl">{part.text}</p>
            )}
          </div>
        ))}
         {isLoading && storyHistory.length > 0 && <LoadingSpinner />}
        <div ref={storyEndRef} />
      </main>
      
      <footer className="flex-shrink-0 p-4 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700/50">
        <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {choices.map((choice, index) => (
                <button
                    key={index}
                    onClick={() => handleChoiceClick(choice)}
                    disabled={isLoading}
                    className="w-full text-left p-3 bg-gray-800/60 rounded-lg border border-gray-700 text-gray-300 hover:bg-indigo-600/30 hover:border-indigo-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-sans text-sm"
                >
                   {choice}
                </button>
            ))}
        </div>
        <form onSubmit={handleSubmit} className="flex items-center space-x-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={isLoading ? "The story is unfolding..." : "Or type your own action..."}
            disabled={isLoading}
            className="flex-grow bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 font-sans disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="bg-indigo-600 text-white rounded-lg p-2.5 hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200"
            aria-label="Send action"
          >
            <SendIcon className="h-5 w-5"/>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default GameScreen;
