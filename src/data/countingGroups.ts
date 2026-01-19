export interface CountingExercise {
  id: string;
  type: 'count' | 'match';
  targetNumber: number;
  totalObjects: number;
  emoji: string;
  instruction: string;
}

export interface CountingGroup {
  id: string;
  name: string;
  description: string;
  exercises: CountingExercise[];
}

export const countingGroups: CountingGroup[] = [
  {
    id: 'count-1-5',
    name: 'Group 1: Count 1-5',
    description: 'Tap each object as you count',
    exercises: [
      {
        id: 'count-1',
        type: 'count',
        targetNumber: 2,
        totalObjects: 2,
        emoji: '⭐',
        instruction: 'Tap each star and count'
      },
      {
        id: 'count-2',
        type: 'count',
        targetNumber: 3,
        totalObjects: 3,
        emoji: '🔵',
        instruction: 'Tap each circle and count'
      },
      {
        id: 'count-3',
        type: 'count',
        targetNumber: 4,
        totalObjects: 4,
        emoji: '❤️',
        instruction: 'Tap each heart and count'
      },
      {
        id: 'count-4',
        type: 'count',
        targetNumber: 5,
        totalObjects: 5,
        emoji: '🟡',
        instruction: 'Tap each circle and count'
      },
      {
        id: 'count-5',
        type: 'count',
        targetNumber: 5,
        totalObjects: 5,
        emoji: '🟢',
        instruction: 'Tap each circle and count'
      }
    ]
  },
  {
    id: 'match-1-5',
    name: 'Group 2: Find the Number 1-5',
    description: 'Tap the right number of objects',
    exercises: [
      {
        id: 'match-1',
        type: 'match',
        targetNumber: 2,
        totalObjects: 5,
        emoji: '⭐',
        instruction: 'Tap 2 stars'
      },
      {
        id: 'match-2',
        type: 'match',
        targetNumber: 3,
        totalObjects: 6,
        emoji: '🔵',
        instruction: 'Tap 3 circles'
      },
      {
        id: 'match-3',
        type: 'match',
        targetNumber: 4,
        totalObjects: 7,
        emoji: '❤️',
        instruction: 'Tap 4 hearts'
      },
      {
        id: 'match-4',
        type: 'match',
        targetNumber: 5,
        totalObjects: 8,
        emoji: '🟡',
        instruction: 'Tap 5 circles'
      },
      {
        id: 'match-5',
        type: 'match',
        targetNumber: 3,
        totalObjects: 6,
        emoji: '🟢',
        instruction: 'Tap 3 circles'
      }
    ]
  },
  {
    id: 'count-6-10',
    name: 'Group 3: Count 6-10',
    description: 'Tap each object as you count',
    exercises: [
      {
        id: 'count-6',
        type: 'count',
        targetNumber: 6,
        totalObjects: 6,
        emoji: '⭐',
        instruction: 'Tap each star and count'
      },
      {
        id: 'count-7',
        type: 'count',
        targetNumber: 7,
        totalObjects: 7,
        emoji: '🔵',
        instruction: 'Tap each circle and count'
      },
      {
        id: 'count-8',
        type: 'count',
        targetNumber: 8,
        totalObjects: 8,
        emoji: '❤️',
        instruction: 'Tap each heart and count'
      },
      {
        id: 'count-9',
        type: 'count',
        targetNumber: 9,
        totalObjects: 9,
        emoji: '🟡',
        instruction: 'Tap each circle and count'
      },
      {
        id: 'count-10',
        type: 'count',
        targetNumber: 10,
        totalObjects: 10,
        emoji: '🟢',
        instruction: 'Tap each circle and count'
      }
    ]
  }
];