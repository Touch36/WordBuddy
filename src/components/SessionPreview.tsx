import React from 'react';

interface SessionPreviewProps {
  words: string[];
  onStart: () => void;
  onCancel: () => void;
}

const SessionPreview: React.FC<SessionPreviewProps> = ({ words, onStart, onCancel }) => {
  const futuraStack = '"Futura-Medium", "Futura", "Lexend", sans-serif';

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'white',
      padding: '2rem',
      fontFamily: futuraStack
    }}>
      <h1 style={{ 
        fontSize: '3.5rem', 
        fontWeight: '500', 
        marginBottom: '0.5rem',
        color: '#0f172a'
      }}>
        Today's Words
      </h1>
      
      <p style={{ 
        fontSize: '1.25rem', 
        color: '#64748b', 
        marginBottom: '3rem',
        fontWeight: '500'
      }}>
        You'll practice {words.length} words in this session
      </p>

      {/* Grid for Word Chips */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '1rem',
        maxWidth: '600px',
        marginBottom: '4rem'
      }}>
        {words.map((word) => (
          <div
            key={word}
            style={{
              background: '#f1f5f9',
              padding: '1rem 2rem',
              borderRadius: '1rem',
              fontSize: '2rem',
              fontWeight: '500', // Futura Medium
              color: '#1e293b',
              minWidth: '120px',
              textAlign: 'center',
              textTransform: 'lowercase',
              letterSpacing: '0.02em'
            }}
          >
            {word}
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div style={{ 
        display: 'flex', 
        gap: '1.5rem', 
        width: '100%', 
        maxWidth: '500px' 
      }}>
        <button
          onClick={onCancel}
          style={{
            flex: 1,
            padding: '1.25rem',
            borderRadius: '1.25rem',
            border: '2px solid #e2e8f0',
            background: 'white',
            color: '#64748b',
            fontSize: '1.25rem',
            fontWeight: '600',
            cursor: 'pointer',
            fontFamily: futuraStack
          }}
        >
          Back to Menu
        </button>
        <button
          onClick={onStart}
          style={{
            flex: 1,
            padding: '1.25rem',
            borderRadius: '1.25rem',
            border: 'none',
            background: '#3b82f6',
            color: 'white',
            fontSize: '1.25rem',
            fontWeight: '600',
            cursor: 'pointer',
            fontFamily: futuraStack,
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}
        >
          Start Practice
        </button>
      </div>
    </div>
  );
};

export default SessionPreview;