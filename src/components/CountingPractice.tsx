import { useState } from 'react';
import { getAppMode } from '../lib/appMode';
import { countingGroups } from '../data/countingGroups';

interface CountingPracticeProps {
  groupId: string;
  onComplete: () => void;
  onMenu: () => void;
}

export default function CountingPractice({ groupId, onComplete, onMenu }: CountingPracticeProps) {
  const group = countingGroups.find((g) => g.id === groupId);
  
  if (!group) {
    return <div>Group not found</div>;
  }

  const [currentExercise, setCurrentExercise] = useState(0);
  const [tappedObjects, setTappedObjects] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const mode = getAppMode();

  const exercise = group.exercises[currentExercise];
  const isCountType = exercise.type === 'count';

  const handleObjectTap = (index: number) => {
    if (showResult) return;
    
    if (!tappedObjects.includes(index)) {
      const newTapped = [...tappedObjects, index];
      setTappedObjects(newTapped);
      
      // For count type, show result immediately when target reached
      if (isCountType && newTapped.length === exercise.targetNumber) {
        setShowResult(true);
      }
      
      // For match type, show result when exactly the right number is tapped
      if (!isCountType && newTapped.length === exercise.targetNumber) {
        setShowResult(true);
      }
    }
  };

  const handleNext = () => {
    if (currentExercise < group.exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      setTappedObjects([]);
      setShowResult(false);
    } else {
      onComplete();
    }
  };

  const handleReset = () => {
    setTappedObjects([]);
    setShowResult(false);
  };

  // Generate object positions in a grid
  const objectPositions = Array.from({ length: exercise.totalObjects }, (_, i) => i);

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
      {/* Top Bar */}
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
          {currentExercise + 1} of {group.exercises.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ maxWidth: '600px', margin: '0 auto 2rem auto', width: '100%' }}>
        <div style={{
          width: '100%',
          height: '8px',
          background: 'rgba(255,255,255,0.2)',
          borderRadius: '4px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${((currentExercise + 1) / group.exercises.length) * 100}%`,
            height: '100%',
            background: '#f59e0b',
            transition: 'width 0.3s'
          }} />
        </div>
      </div>

      {/* Main Content */}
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
          {/* Target Number (for match type) */}
          {!isCountType && (
            <div style={{
              fontSize: 'clamp(4rem, 15vw, 8rem)',
              fontWeight: 700,
              color: '#f59e0b',
              marginBottom: '2rem',
              fontFamily: '"Futura-Medium", "Futura", "Lexend", sans-serif',
            }}>
              {exercise.targetNumber}
            </div>
          )}

          {/* Current Count (for count type) */}
          {isCountType && (
            <div style={{
              fontSize: 'clamp(4rem, 15vw, 8rem)',
              fontWeight: 700,
              color: tappedObjects.length === exercise.targetNumber ? '#22c55e' : '#f59e0b',
              marginBottom: '2rem',
              fontFamily: '"Futura-Medium", "Futura", "Lexend", sans-serif',
            }}>
              {tappedObjects.length}
            </div>
          )}

          {/* Instruction */}
          <div style={{
            fontSize: '1.125rem',
            color: '#64748b',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            {exercise.instruction}
          </div>

          {/* Objects Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
            gap: '1rem',
            justifyContent: 'center',
            maxWidth: '500px',
            marginBottom: '2rem',
          }}>
            {objectPositions.map((index) => (
              <button
                key={index}
                onClick={() => handleObjectTap(index)}
                disabled={showResult}
                style={{
                  fontSize: 'clamp(3rem, 8vw, 4rem)',
                  background: tappedObjects.includes(index) ? '#dbeafe' : 'transparent',
                  border: tappedObjects.includes(index) ? '3px solid #3b82f6' : '3px solid transparent',
                  borderRadius: '16px',
                  padding: '1rem',
                  cursor: showResult ? 'default' : 'pointer',
                  transition: 'all 0.2s',
                  transform: tappedObjects.includes(index) ? 'scale(0.9)' : 'scale(1)',
                }}
              >
                {exercise.emoji}
              </button>
            ))}
          </div>

          {/* Result Message */}
          {showResult && (
            <div style={{
              fontSize: '2rem',
              fontWeight: 700,
              color: '#22c55e',
              marginBottom: '2rem',
              textAlign: 'center'
            }}>
              {isCountType ? `You counted ${exercise.targetNumber}! 🎉` : `Perfect! You found ${exercise.targetNumber}! 🎉`}
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            {!showResult && tappedObjects.length > 0 && (
              <button
                onClick={handleReset}
                style={{
                  padding: '1rem 2rem',
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  borderRadius: '12px',
                  border: '2px solid #cbd5e1',
                  background: 'white',
                  color: '#64748b',
                  cursor: 'pointer',
                }}
              >
                Try Again
              </button>
            )}
            
            {showResult && (
              <button
                onClick={handleNext}
                style={{
                  padding: '1rem 3rem',
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  borderRadius: '12px',
                  border: 'none',
                  background: '#f59e0b',
                  color: 'white',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)',
                }}
              >
                {currentExercise < group.exercises.length - 1 ? 'Next Exercise →' : 'Finish! 🎉'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}