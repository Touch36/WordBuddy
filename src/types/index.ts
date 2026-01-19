export interface SightWord {
  id: string;
  word: string;
  imageUrl: string;
  reviewBucket: 0 | 1 | 2; // 0=new, 1=learning, 2=mastered
  lastReviewed: Date | null;
  timesCorrect: number;
  timesIncorrect: number;
  createdAt: Date;
}

export interface PracticeSession {
  words: SightWord[];
  currentIndex: number;
  completedCount: number;
}