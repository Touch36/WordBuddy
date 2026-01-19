import { Container, Title, Stack } from '@mantine/core';
import { useState, useEffect } from 'react';
import { getAppMode, setAppMode } from '../lib/appMode';

interface MainMenuProps {
  onNavigate: (view: 'flashcards' | 'reading' | 'counting' | 'dashboard') => void;
}

// Updated type to include 'visual' and remove 'ds'
type WordList = 'visual' | 'dolch' | 'fry';

export default function MainMenu({ onNavigate }: MainMenuProps) {
  const [mode, setMode] = useState<'test' | 'real'>('test');
  const [wordList, setWordList] = useState<WordList>('visual'); // Default to visual

  useEffect(() => {
    setMode(getAppMode());
    const savedList = localStorage.getItem('milestones-word-list') as WordList;
    // If the saved list was 'ds', migrate it to 'visual' automatically
    if (savedList === 'ds' as any || !savedList) {
      handleWordListChange('visual');
    } else {
      setWordList(savedList);
    }
  }, []);

  const handleModeToggle = () => {
    const newMode = mode === 'test' ? 'real' : 'test';
    
    if (newMode === 'real') {
      const confirmed = window.confirm(
        'Switch to REAL MODE?\n\nThis will record data to your son\'s actual progress.\n\nContinue?'
      );
      if (!confirmed) return;
    }
    
    setAppMode(newMode);
    setMode(newMode);
  };

  const handleWordListChange = (list: WordList) => {
    localStorage.setItem('milestones-word-list', list);
    setWordList(list);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #000000 100%)',
      paddingTop: '3rem',
      paddingBottom: '3rem',
      margin: 0,
      width: '100%'
    }}>
      <Container size="sm" style={{ padding: '0 1rem' }}>
        <Stack gap="xl" align="center">
          {/* Mode Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ color: 'white', fontSize: '0.875rem', fontWeight: 500 }}>
              TEST
            </span>
            <button
              onClick={handleModeToggle}
              style={{
                width: '50px',
                height: '28px',
                borderRadius: '14px',
                border: 'none',
                background: mode === 'real' ? '#2f9e44' : '#6c757d',
                position: 'relative',
                cursor: 'pointer',
                transition: 'background 0.3s',
              }}
            >
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'white',
                  position: 'absolute',
                  top: '3px',
                  left: mode === 'real' ? '25px' : '3px',
                  transition: 'left 0.3s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                }}
              />
            </button>
            <span style={{ color: 'white', fontSize: '0.875rem', fontWeight: 500 }}>
              REAL
            </span>
          </div>

          <Title 
            order={1} 
            size="3.5rem" 
            style={{ 
              textAlign: 'center', 
              color: 'white',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
              marginBottom: '0.5rem'
            }}
          >
            Milestones ⭐
          </Title>

          {/* Word List Selector - UPDATED LABELS */}
          <div style={{ 
            display: 'flex', 
            gap: '0.5rem',
            background: 'rgba(255,255,255,0.1)',
            padding: '0.5rem',
            borderRadius: '12px',
          }}>
            <button
              onClick={() => handleWordListChange('visual')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                background: wordList === 'visual' ? '#3b82f6' : 'transparent',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              Visual Words
            </button>
            <button
              onClick={() => handleWordListChange('dolch')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                background: wordList === 'dolch' ? '#3b82f6' : 'transparent',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              Dolch
            </button>
            <button
              onClick={() => handleWordListChange('fry')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                background: wordList === 'fry' ? '#3b82f6' : 'transparent',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              Fry
            </button>
          </div>

          <Stack gap="lg" style={{ width: '100%' }}>
            {/* Sight Words Card */}
            <div
              onClick={() => onNavigate('flashcards')}
              style={{
                cursor: 'pointer',
                transition: 'transform 0.2s',
                padding: '2rem',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <div style={{ textAlign: 'center', fontSize: '4rem', marginBottom: '0.5rem' }}>
                🔤
              </div>
              <div style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 700, color: 'white' }}>
                Sight Words
              </div>
            </div>

            {/* Reading Practice Card */}
            <div
              onClick={() => onNavigate('reading')}
              style={{
                cursor: 'pointer',
                transition: 'transform 0.2s',
                padding: '2rem',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <div style={{ textAlign: 'center', fontSize: '4rem', marginBottom: '0.5rem' }}>
                📖
              </div>
              <div style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 700, color: 'white' }}>
                Reading Practice
              </div>
            </div>

            {/* Counting Card */}
            <div
              onClick={() => onNavigate('counting')}
              style={{
                cursor: 'pointer',
                transition: 'transform 0.2s',
                padding: '2rem',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <div style={{ textAlign: 'center', fontSize: '4rem', marginBottom: '0.5rem' }}>
                🔢
              </div>
              <div style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 700, color: 'white' }}>
                Counting
              </div>
            </div>
          </Stack>

          {/* Parent Dashboard */}
          <div
            onClick={() => onNavigate('dashboard')}
            style={{
              marginTop: '2rem',
              cursor: 'pointer',
              padding: '1rem 2rem',
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255,255,255,0.3)',
            }}
          >
            <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'white' }}>
              📊 Parent Dashboard
            </div>
          </div>
        </Stack>
      </Container>
    </div>
  );
}