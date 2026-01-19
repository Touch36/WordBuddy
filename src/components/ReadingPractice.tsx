import { useState } from 'react';
import { getAppMode } from '../lib/appMode';
import { readingGroups } from '../data/readingGroups';

interface ReadingPracticeProps {
  groupId: string;
  onComplete: () => void;
  onMenu: () => void;
}

export default function ReadingPractice({ groupId, onComplete, onMenu }: ReadingPracticeProps) {
  const group = readingGroups.find((g) => g.id === groupId);
  
  if (!group) {
    return <div>Group not found</div>;
  }

  const [currentSentence, setCurrentSentence] = useState(0);
  const [highlightedWords, setHighlightedWords] = useState<number[]>([]);
  const mode = getAppMode();

  const sentence = group.sentences[currentSentence];

  const handleWordClick = (index: number) => {
    if (!highlightedWords.includes(index)) {
      setHighlightedWords([...highlightedWords, index]);
    }
  };

  const handleNext = () => {
    if (currentSentence < group.sentences.length - 1) {
      setCurrentSentence(currentSentence + 1);
      setHighlightedWords([]);
    } else {
      onComplete();
    }
  };

  const allWordsRead = highlightedWords.length === sentence.words.length;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #000000 100%)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <button
          onClick={onMenu}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.7)',
            fontSize: '0.9rem',
            cursor: 'pointer',
            padding: '0.5rem 1rem',
          }}
        >
          ← Menu
        </button>

        <div style={{ 
          padding: '0.25rem 0.6rem',
          borderRadius: '6px',
          background: mode === 'test' ? '#FFA500' : '#2f9e44',
          color: 'white',
          fontSize: '0.7rem',
          fontWeight: 700,
          letterSpacing: '0.5px',
        }}>
          {mode === 'test' ? 'TEST' : 'REAL'}
        </div>

        <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', fontWeight: 600 }}>
          {currentSentence + 1} of {group.sentences.length}
        </div>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto 2rem auto', width: '100%' }}>
        <div style={{
          width: '100%',
          height: '8px',
          background: 'rgba(255,255,255,0.2)',
          borderRadius: '4px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${((currentSentence + 1) / group.sentences.length) * 100}%`,
            height: '100%',
            background: '#3b82f6',
            transition: 'width 0.3s'
          }} />
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', maxWidth: '900px', margin: '0 auto', width: '100%' }}>
        <div
          style={{
            width: '100%',
            minHeight: '500px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'white',
            borderRadius: '24px',
            padding: '3rem',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
          }}
        >
          {/* Image - Always visible as visual hint */}
          <div style={{
            width: '100%',
            maxWidth: '450px',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img 
              key={sentence.id}
              src={sentence.imageUrl} 
              alt={sentence.visualWord}
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '350px',
                objectFit: 'contain',
              }}
            />
          </div>

          {/* Instructions */}
          <div style={{
            fontSize: '1.125rem',
            color: '#64748b',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            Tap each word as you read
          </div>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            marginBottom: '3rem',
          }}>
            {sentence.words.map((word: string, index: number) => (
              <button
                key={index}
                onClick={() => handleWordClick(index)}
                disabled={allWordsRead}
                style={{
                  fontFamily: '"Futura-Medium", "Futura", "Lexend", sans-serif',
                  fontSize: 'clamp(2.5rem, 8vw, 4rem)',
                  fontWeight: 500,
                  color: highlightedWords.includes(index) ? '#3b82f6' : '#1e293b',
                  background: highlightedWords.includes(index) ? '#dbeafe' : 'transparent',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '12px',
                  cursor: allWordsRead ? 'default' : 'pointer',
                  transition: 'all 0.2s',
                  textDecoration: highlightedWords.includes(index) ? 'underline' : 'none',
                  textDecorationColor: '#3b82f6',
                  textDecorationThickness: '3px',
                  letterSpacing: '0.02em',
                }}
              >
                {word}
              </button>
            ))}
          </div>

          {allWordsRead && (
            <button
              onClick={handleNext}
              style={{
                padding: '1rem 3rem',
                fontSize: '1.25rem',
                fontWeight: 600,
                borderRadius: '12px',
                border: 'none',
                background: '#3b82f6',
                color: 'white',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
              }}
            >
              {currentSentence < group.sentences.length - 1 ? 'Next Sentence →' : 'Finish! 🎉'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}