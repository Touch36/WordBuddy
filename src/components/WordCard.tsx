import React, { useState, useEffect, useMemo } from 'react';

interface WordCardProps {
  word: string;
  wordId: string;
  imageUrl?: string;
  onCorrect: () => void;
  onIncorrect: () => void;
  onBack: () => void;
  onMenu: () => void;
  currentIndex: number;
  totalWords: number;
  canGoBack: boolean;
}

const WordCard: React.FC<WordCardProps> = ({ 
  word,
  wordId,
  imageUrl, 
  onCorrect, 
  onIncorrect, 
  onBack,
  onMenu,
  currentIndex, 
  totalWords,
  canGoBack
}) => {
  const [showAudio, setShowAudio] = useState(false);
  const futuraStack = '"Futura-Medium", "Futura", "Lexend", sans-serif';

  // Reset audio icon and trigger speech delay
  useEffect(() => {
    setShowAudio(false);
    const timer = setTimeout(() => setShowAudio(true), 1200);
    return () => clearTimeout(timer);
  }, [word]);

  const playSpeech = () => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.rate = 0.8; 
    window.speechSynthesis.speak(utterance);
  };

  // Memoizing the card content prevents the "lag" during transitions
  const cardContent = useMemo(() => (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      gap: '0.5rem',
      flex: 1 
    }}>
      {/* Image Container - Only shows when imageUrl exists */}
      {imageUrl && (
        <div style={{ 
          height: '22vh', 
          minHeight: '180px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          marginBottom: '1rem'
        }}>
          <img 
            key={wordId}
            src={imageUrl} 
            style={{ height: '100%', width: 'auto', objectFit: 'contain' }} 
            alt=""
            loading="eager" 
          />
        </div>
      )}

      <h1 style={{ 
        fontSize: 'clamp(3.5rem, 18vw, 7.5rem)', 
        fontWeight: '500', 
        color: '#1e293b', 
        margin: '0',
        lineHeight: '1',
        textTransform: 'lowercase',
        letterSpacing: '0.02em',
        fontFamily: futuraStack
      }}>
        {word}
      </h1>
    </div>
  ), [word, wordId, imageUrl, futuraStack]);

  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      backgroundColor: '#0f0f23',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '1rem',
      fontFamily: futuraStack,
      overflow: 'hidden',
      boxSizing: 'border-box'
    }}>
      {/* Top Header */}
      <div style={{ width: '100%', maxWidth: '500px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <button onClick={onMenu} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '1rem', cursor: 'pointer', fontWeight: '500' }}>✕ Quit</button>
        <div style={{ color: 'white', fontSize: '1rem', fontWeight: '500', backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.8rem', borderRadius: '1rem' }}>
          {currentIndex + 1} / {totalWords}
        </div>
      </div>

      {/* Main White Card */}
      <div style={{
        flex: 1,
        width: '100%',
        maxWidth: '520px',
        backgroundColor: 'white',
        borderRadius: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem',
        boxSizing: 'border-box',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)'
      }}>
        
        {cardContent}

        {/* Fixed Speaker Area */}
        <div style={{ height: '80px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {showAudio && (
            <button 
              onClick={playSpeech} 
              style={{ 
                background: '#f1f5f9', 
                border: 'none', 
                width: '64px', 
                height: '64px', 
                borderRadius: '50%', 
                cursor: 'pointer', 
                fontSize: '2rem',
                transition: 'transform 0.1s active'
              }}
            >
              🔊
            </button>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div style={{ width: '100%', maxWidth: '500px', padding: '1.25rem 0' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <button 
            onClick={onIncorrect} 
            style={{ 
              flex: 1, 
              backgroundColor: '#f97316', 
              border: 'none', 
              borderBottom: '4px solid #c2410c', 
              borderRadius: '1.25rem', 
              padding: '1.25rem', 
              fontSize: '1.5rem', 
              fontWeight: '700', 
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Not Yet
          </button>
          <button 
            onClick={onCorrect} 
            style={{ 
              flex: 1, 
              backgroundColor: '#22c55e', 
              border: 'none', 
              borderBottom: '4px solid #15803d', 
              borderRadius: '1.25rem', 
              padding: '1.25rem', 
              fontSize: '1.5rem', 
              fontWeight: '700', 
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Got It!
          </button>
        </div>

        <div style={{ height: '24px', textAlign: 'center' }}>
          {canGoBack && (
            <button 
              onClick={onBack} 
              style={{ 
                background: 'none', 
                border: 'none', 
                color: '#94a3b8', 
                fontSize: '1.1rem', 
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              ← Go Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default WordCard;