import { getWordStats } from './wordTracking';

export interface WordSelectionResult {
  selectedWords: string[];
  breakdown: {
    struggling: number;
    progressing: number;
    new: number;
    mastered: number;
  };
}

export async function selectSessionWords(
  allWords: { id: string; word: string }[]
): Promise<WordSelectionResult> {
  const stats = await getWordStats();
  const SESSION_SIZE = 5; // Reduced for better focus
  
  const categorized = {
    new: [] as string[],
    struggling: [] as Array<{ id: string; timesShown: number }>,
    progressing: [] as string[],
    mastered: [] as string[],
  };
  
  const statsMap = new Map(stats.map(s => [s.wordId, s]));
  
  allWords.forEach(word => {
    const stat = statsMap.get(word.id);
    
    if (!stat || stat.timesShown === 0) {
      categorized.new.push(word.id);
    } else if (stat.timesCorrect >= 5) {
      categorized.mastered.push(word.id);
    } else {
      if (stat.successRate < 50) {
        categorized.struggling.push({ id: word.id, timesShown: stat.timesShown });
      } else {
        categorized.progressing.push(word.id);
      }
    }
  });

  categorized.new = shuffleArray(categorized.new);
  categorized.struggling.sort((a, b) => b.timesShown - a.timesShown);
  
  const selected: string[] = [];
  const breakdown = { struggling: 0, progressing: 0, new: 0, mastered: 0 };
  
  const includeMastered = Math.random() < 0.33 && categorized.mastered.length > 0;
  
  if (includeMastered) {
    // 1 mastered, 1 struggling, 1 progressing, 2 new
    const m = Math.min(1, categorized.mastered.length);
    selected.push(...shuffleArray(categorized.mastered).slice(0, m));
    breakdown.mastered = m;
  }

  // Add 1-2 struggling
  const sMax = includeMastered ? 1 : 2;
  const sAdd = Math.min(sMax, categorized.struggling.length);
  selected.push(...categorized.struggling.slice(0, sAdd).map(w => w.id));
  breakdown.struggling = sAdd;

  // Add progressing
  const pAdd = Math.min(1, categorized.progressing.length);
  selected.push(...shuffleArray(categorized.progressing).slice(0, pAdd));
  breakdown.progressing = pAdd;

  // Fill remainder with New words
  const remaining = SESSION_SIZE - selected.length;
  const nAdd = Math.min(remaining, categorized.new.length);
  selected.push(...categorized.new.slice(0, nAdd));
  breakdown.new = nAdd;

  return {
    selectedWords: shuffleArray(selected),
    breakdown,
  };
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}