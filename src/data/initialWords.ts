import type { SightWord } from '../types';

// DS-Specific: Core personal words + high-frequency action verbs
// Prioritizes communication, agency, and concrete/visual concepts
export const initialWords: Omit<SightWord, 'lastReviewed' | 'timesCorrect' | 'timesIncorrect' | 'createdAt' | 'reviewBucket'>[] = [
  {
    id: 'word-I',
    word: 'I',
    imageUrl: '',
  },
  {
    id: 'word-see',
    word: 'see',
    imageUrl: '',
  },
  {
    id: 'word-go',
    word: 'go',
    imageUrl: '',
  },
  {
    id: 'word-stop',
    word: 'stop',
    imageUrl: '',
  },
  {
    id: 'word-like',
    word: 'like',
    imageUrl: '',
  },
  {
    id: 'word-want',
    word: 'want',
    imageUrl: '',
  },
  {
    id: 'word-play',
    word: 'play',
    imageUrl: '',
  },
  {
    id: 'word-eat',
    word: 'eat',
    imageUrl: '',
  },
  {
    id: 'word-help',
    word: 'help',
    imageUrl: '',
  },
  {
    id: 'word-look',
    word: 'look',
    imageUrl: '',
  },
];