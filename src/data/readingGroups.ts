export interface ReadingSentence {
  id: string;
  text: string;
  words: string[];
  visualWord: string;
  imageUrl: string;
}

export interface ReadingGroup {
  id: string;
  name: string;
  pattern: string;
  sentences: ReadingSentence[];
}

export const readingGroups: ReadingGroup[] = [
  {
    id: 'group-1',
    name: 'Group 1: I See',
    pattern: 'I see the ____',
    sentences: [
      {
        id: 'sent-1-1',
        text: 'I see the cat',
        words: ['I', 'see', 'the', 'cat'],
        visualWord: 'cat',
        imageUrl: '/images/cat.png'
      },
      {
        id: 'sent-1-2',
        text: 'I see the dog',
        words: ['I', 'see', 'the', 'dog'],
        visualWord: 'dog',
        imageUrl: '/images/dog.png'
      },
      {
        id: 'sent-1-3',
        text: 'I see the ball',
        words: ['I', 'see', 'the', 'ball'],
        visualWord: 'ball',
        imageUrl: '/images/ball.png'
      },
      {
        id: 'sent-1-4',
        text: 'I see the hat',
        words: ['I', 'see', 'the', 'hat'],
        visualWord: 'hat',
        imageUrl: '/images/hat.png'
      },
      {
        id: 'sent-1-5',
        text: 'I see the car',
        words: ['I', 'see', 'the', 'car'],
        visualWord: 'car',
        imageUrl: '/images/car.png'
      }
    ]
  },
  {
    id: 'group-2',
    name: 'Group 2: Describing',
    pattern: 'The ____ is ____',
    sentences: [
      {
        id: 'sent-2-1',
        text: 'The tree is tall',
        words: ['The', 'tree', 'is', 'tall'],
        visualWord: 'tree',
        imageUrl: '/images/tree.png'
      },
      {
        id: 'sent-2-2',
        text: 'The sun is bright',
        words: ['The', 'sun', 'is', 'bright'],
        visualWord: 'sun',
        imageUrl: '/images/sun.png'
      },
      {
        id: 'sent-2-3',
        text: 'The bird is small',
        words: ['The', 'bird', 'is', 'small'],
        visualWord: 'bird',
        imageUrl: '/images/bird.png'
      },
      {
        id: 'sent-2-4',
        text: 'The fish is wet',
        words: ['The', 'fish', 'is', 'wet'],
        visualWord: 'fish',
        imageUrl: '/images/fish.png'
      },
      {
        id: 'sent-2-5',
        text: 'The star is bright',
        words: ['The', 'star', 'is', 'bright'],
        visualWord: 'star',
        imageUrl: '/images/star.png'
      }
    ]
  }
];