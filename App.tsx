
import React, { useState, useCallback } from 'react';
import { GameState, StoryPart, Genre } from './types';
import { GENRES } from './constants';
import { startGame, nextStep } from './services/geminiService';
import GenreSelector from './components/GenreSelector';
import GameScreen from './components/GameScreen';
import { GameResponse } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [storyHistory, setStoryHistory] = useState<StoryPart[]>([]);
  const [choices, setChoices] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleRestart = useCallback(() => {
    setGameState(GameState.START);
    setStoryHistory([]);
    setChoices([]);
    setError(null);
  }, []);

  const handleGenreSelect = useCallback(async (genre: Genre) => {
    setGameState(GameState.LOADING);
    setError(null);
    try {
      const initialResponse = await startGame(genre.id);
      if (!initialResponse) {
        throw new Error("Failed to start the game. The AI response was empty.");
      }
      
      const newHistory: StoryPart[] = [
        { type: 'ai', text: initialResponse.scene },
        { type: 'ai', text: `You are ${initialResponse.character}` },
        { type: 'ai', text: initialResponse.situation },
      ];

      setStoryHistory(newHistory);
      setChoices(initialResponse.choices);
      setGameState(GameState.PLAYING);
    } catch (err) {
      console.error(err);
      setError('The story could not begin. Please try again.');
      setGameState(GameState.ERROR);
    }
  }, []);

  const handlePlayerAction = useCallback(async (action: string) => {
    setGameState(GameState.LOADING);
    setError(null);
    // FIX: Explicitly type `newHistory` to prevent TypeScript from widening the `type` property to `string`.
    const newHistory: StoryPart[] = [...storyHistory, { type: 'player', text: action }];
    setStoryHistory(newHistory);
    setChoices([]);

    try {
      const response: GameResponse = await nextStep(newHistory, action);
       if (!response) {
        throw new Error("Failed to continue the game. The AI response was empty.");
      }

      setStoryHistory(prev => [...prev, { type: 'ai', text: response.situation }]);
      setChoices(response.choices);
      setGameState(GameState.PLAYING);
    } catch (err) {
      console.error(err);
      setError('The story could not continue. Please try again.');
      setGameState(GameState.ERROR);
    }
  }, [storyHistory]);

  const renderContent = () => {
    switch (gameState) {
      case GameState.START:
      case GameState.ERROR:
        return (
          <GenreSelector 
            genres={GENRES} 
            onSelectGenre={handleGenreSelect} 
            isLoading={false} 
            error={error}
            onRestart={handleRestart}
          />
        );
      case GameState.PLAYING:
      case GameState.LOADING:
        return (
          <GameScreen
            storyHistory={storyHistory}
            choices={choices}
            isLoading={gameState === GameState.LOADING}
            onPlayerAction={handlePlayerAction}
            onRestart={handleRestart}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="font-sans antialiased text-gray-200 bg-gray-900 min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-3xl mx-auto flex-grow flex flex-col">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;