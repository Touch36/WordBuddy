import { useState, useEffect, useCallback } from 'react';
import type { SightWord } from './types';
import { initialWords } from './data/initialWords';
import { dolchPrePrimer } from './data/dolchPrePrimer';
import { fryFirst100 } from './data/fryFirst100';
import { visualWords } from './data/visualWords';
import WordCard from './components/WordCard';
import MainMenu from './components/MainMenu';
import Dashboard from './components/Dashboard';
import SessionPreview from './components/SessionPreview';
import ReadingPractice from './components/ReadingPractice';
import ReadingGroupSelector from './components/ReadingGroupSelector';
import CountingPractice from './components/CountingPractice';
import CountingGroupSelector from './components/CountingGroupSelector';
import { trackWordCorrect, trackWordIncorrect } from './lib/wordTracking';
import { selectSessionWords } from './lib/wordSelection';
import './App.css';

function App() {
  const [currentActivity, setCurrentActivity] = useState<'menu' | 'preview' | 'flashcards' | 'reading' | 'counting' | 'dashboard'>('menu');
  const [words, setWords] = useState<SightWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [selectedReadingGroup, setSelectedReadingGroup] = useState<string | null>(null);
  const [selectedCountingGroup, setSelectedCountingGroup] = useState<string | null>(null);

  // Load full word list based on selection
  const loadWordList = useCallback(() => {
    const savedList = localStorage.getItem('milestones-word-list') || 'ds';
    let sourceWords;
    
    if (savedList === 'dolch') {
      sourceWords = dolchPrePrimer;
    } else if (savedList === 'fry') {
      sourceWords = fryFirst100;
    } else if (savedList === 'visual') {
      sourceWords = visualWords;
    } else {
      sourceWords = initialWords;
    }
    
    return sourceWords;
  }, []);

  // Select 10 words for session using smart algorithm
  const loadSessionWords = useCallback(async (wordList: { id: string; word: string }[]) => {
    const { selectedWords } = await selectSessionWords(wordList);
    
    console.log('🎯 Selected word IDs:', selectedWords);
    
    // Filter to only selected words
    const sessionWords = wordList.filter(w => selectedWords.includes(w.id));
    
    console.log('📝 Session words:', sessionWords.map(w => w.word));
    
    const initialized: SightWord[] = sessionWords.map((w: any) => ({
      ...w,
      reviewBucket: 0,
      lastReviewed: null,
      timesCorrect: 0,
      timesIncorrect: 0,
      createdAt: new Date()
    }));
    
    setWords(initialized);
  }, []);

  // Initialize word list on first load
  useEffect(() => {
    const wordList = loadWordList();
    loadSessionWords(wordList);
  }, [loadWordList, loadSessionWords]);

  // Load new session when navigating to preview (ALWAYS reload list)
  useEffect(() => {
    if (currentActivity === 'preview') {
      const wordList = loadWordList();
      loadSessionWords(wordList);
    }
  }, [currentActivity, loadWordList, loadSessionWords]);

  const handleCorrect = async () => {
    const updatedWords = [...words];
    updatedWords[currentIndex].timesCorrect += 1;
    setWords(updatedWords);
    
    // Track in Firebase
    await trackWordCorrect(words[currentIndex].id);
    
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setSessionComplete(true);
    }
  };

  const handleIncorrect = async () => {
    const updatedWords = [...words];
    updatedWords[currentIndex].timesIncorrect += 1;
    setWords(updatedWords);
    
    // Track in Firebase
    await trackWordIncorrect(words[currentIndex].id);
    
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setSessionComplete(true);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleRestart = async () => {
    // Go back to preview to show new word selection
    setCurrentActivity('preview');
    setCurrentIndex(0);
    setSessionComplete(false);
  };

  const handleBackToMenu = () => {
    setCurrentActivity('menu');
    setCurrentIndex(0);
    setSessionComplete(false);
    setSelectedReadingGroup(null);
    setSelectedCountingGroup(null);
  };

  const handleStartSession = () => {
    setCurrentActivity('flashcards');
  };

  const handleNavigateFromMenu = (view: 'flashcards' | 'reading' | 'counting' | 'dashboard') => {
    if (view === 'flashcards') {
      setCurrentActivity('preview'); // Show preview before flashcards
    } else {
      setCurrentActivity(view);
    }
  };

  // Show main menu
  if (currentActivity === 'menu') {
    return <MainMenu onNavigate={handleNavigateFromMenu} />;
  }

  // Show session preview
  if (currentActivity === 'preview') {
    if (words.length === 0) {
      return <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f0f23 0%, #000000 100%)',
        color: 'white',
        fontSize: '1.5rem'
      }}>
        Loading session...
      </div>;
    }
    
    return (
      <SessionPreview
        words={words.map(w => w.word)}
        onStart={handleStartSession}
        onCancel={handleBackToMenu}
      />
    );
  }

  // Show dashboard
  if (currentActivity === 'dashboard') {
    return <Dashboard onBackToMenu={handleBackToMenu} />;
  }

  // Show reading practice
  if (currentActivity === 'reading') {
    if (!selectedReadingGroup) {
      return (
        <ReadingGroupSelector
          onSelectGroup={(groupId: string) => setSelectedReadingGroup(groupId)}
          onBack={handleBackToMenu}
        />
      );
    }
    
    return (
      <ReadingPractice
        groupId={selectedReadingGroup}
        onComplete={() => {
          setSelectedReadingGroup(null);
          setCurrentActivity('menu');
        }}
        onMenu={() => {
          setSelectedReadingGroup(null);
          handleBackToMenu();
        }}
      />
    );
  }

  // Show counting practice
  if (currentActivity === 'counting') {
    if (!selectedCountingGroup) {
      return (
        <CountingGroupSelector
          onSelectGroup={(groupId: string) => setSelectedCountingGroup(groupId)}
          onBack={handleBackToMenu}
        />
      );
    }
    
    return (
      <CountingPractice
        groupId={selectedCountingGroup}
        onComplete={() => {
          setSelectedCountingGroup(null);
          setCurrentActivity('menu');
        }}
        onMenu={() => {
          setSelectedCountingGroup(null);
          handleBackToMenu();
        }}
      />
    );
  }

  // Flashcards activity
  if (words.length === 0) {
    return <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0f0f23 0%, #000000 100%)',
      color: 'white',
      fontSize: '1.5rem'
    }}>
      Loading session...
    </div>;
  }

  if (sessionComplete) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #000000 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'system-ui'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '1.5rem',
          boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
          padding: '3rem',
          maxWidth: '500px',
          width: '100%',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</h1>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Great Job!
          </h2>
          <p style={{ fontSize: '1.5rem', color: '#64748b', marginBottom: '2rem' }}>
            You practiced {words.length} words!
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={handleBackToMenu}
              style={{
                padding: '1rem 2rem',
                fontSize: '1.25rem',
                fontWeight: '600',
                borderRadius: '1rem',
                border: '2px solid #cbd5e1',
                background: 'white',
                color: '#64748b',
                cursor: 'pointer'
              }}
            >
              ← Menu
            </button>
            <button
              onClick={handleRestart}
              style={{
                padding: '1rem 2rem',
                fontSize: '1.25rem',
                fontWeight: '600',
                borderRadius: '1rem',
                border: 'none',
                background: '#3b82f6',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Practice Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <WordCard
      word={words[currentIndex].word}
      wordId={words[currentIndex].id}
      imageUrl={(words[currentIndex] as any).imageUrl}
      onCorrect={handleCorrect}
      onIncorrect={handleIncorrect}
      onBack={handleBack}
      onMenu={handleBackToMenu}
      currentIndex={currentIndex}
      totalWords={words.length}
      canGoBack={currentIndex > 0}
    />
  );
}

export default App;