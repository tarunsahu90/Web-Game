
export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
}

export interface StoryPart {
  type: 'ai' | 'player';
  text: string;
}

export interface Genre {
  id: string;
  name: string;
  description: string;
  emoji: string;
}

export interface GameResponse {
  scene: string;
  character: string;
  situation: string;
  choices: string[];
}
