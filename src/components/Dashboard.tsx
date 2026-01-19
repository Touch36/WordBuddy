import { useState, useEffect } from 'react';
import { getWordStats, clearTestData, type WordStats } from '../lib/wordTracking';
import { getAppMode, setAppMode, type AppMode } from '../lib/appMode';

interface DashboardProps {
  onBackToMenu: () => void;
}

export default function Dashboard({ onBackToMenu }: DashboardProps) {
  const [stats, setStats] = useState<WordStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<AppMode>(getAppMode());

  useEffect(() => {
    loadStats();
  }, [mode]);

  async function loadStats() {
    setLoading(true);
    const data = await getWordStats();
    data.sort((a, b) => {
      if (!a.lastReviewed) return 1;
      if (!b.lastReviewed) return -1;
      return b.lastReviewed.getTime() - a.lastReviewed.getTime();
    });
    setStats(data);
    setLoading(false);
  }

  function handleModeChange(newMode: AppMode) {
    setAppMode(newMode);
    setMode(newMode);
  }

  async function handleClearTestData() {
    if (mode !== 'test') return;
    
    const confirmed = window.confirm('Clear all test data? This cannot be undone.');
    if (confirmed) {
      await clearTestData();
      loadStats();
    }
  }

  const totalWords = stats.length;
  const totalExposures = stats.reduce((sum, w) => sum + w.timesShown, 0);
  const masteredWords = stats.filter(w => w.successRate >= 80 && w.timesShown >= 3).length;
  const needsPractice = stats.filter(w => w.successRate < 50 && w.timesShown >= 2).length;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #dbeafe, #e0e7ff)',
      padding: '2rem 1rem',
      fontFamily: 'system-ui'
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <h1 style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold', 
            color: '#1e293b',
            fontFamily: 'Georgia, "Times New Roman", serif'
          }}>
            📊 Progress Dashboard
          </h1>
          <button
            onClick={onBackToMenu}
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              fontWeight: '500',
              borderRadius: '0.5rem',
              border: '2px solid #cbd5e1',
              background: 'white',
              color: '#64748b',
              cursor: 'pointer'
            }}
          >
            ← Menu
          </button>
        </div>

        {/* Mode Toggle */}
        <div style={{
          background: 'white',
          borderRadius: '1rem',
          padding: '1.5rem',
          marginBottom: '2rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: '600', color: '#1e293b', marginBottom: '0.25rem' }}>
              Data Mode
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
              {mode === 'test' ? '🧪 Test Mode - Safe to experiment' : '📊 Real Mode - Tracking your son\'s progress'}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => handleModeChange('test')}
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: '600',
                borderRadius: '0.5rem',
                border: 'none',
                background: mode === 'test' ? '#f59e0b' : '#f3f4f6',
                color: mode === 'test' ? 'white' : '#6b7280',
                cursor: 'pointer'
              }}
            >
              🧪 Test
            </button>
            <button
              onClick={() => handleModeChange('real')}
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: '600',
                borderRadius: '0.5rem',
                border: 'none',
                background: mode === 'real' ? '#3b82f6' : '#f3f4f6',
                color: mode === 'real' ? 'white' : '#6b7280',
                cursor: 'pointer'
              }}
            >
              📊 Real
            </button>
            
            {mode === 'test' && stats.length > 0 && (
              <button
                onClick={handleClearTestData}
                style={{
                  padding: '0.75rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  borderRadius: '0.5rem',
                  border: '2px solid #ef4444',
                  background: 'white',
                  color: '#ef4444',
                  cursor: 'pointer'
                }}
              >
                🗑️ Clear Test Data
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div style={{
            background: 'white',
            borderRadius: '1rem',
            padding: '3rem',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <p style={{ fontSize: '1.25rem', color: '#64748b' }}>
              Loading progress data...
            </p>
          </div>
        ) : stats.length === 0 ? (
          <div style={{
            background: 'white',
            borderRadius: '1rem',
            padding: '3rem',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <p style={{ fontSize: '1.25rem', color: '#64748b', marginBottom: '1rem' }}>
              No practice data yet!
            </p>
            <p style={{ fontSize: '1rem', color: '#94a3b8' }}>
              Start practicing sight words to see progress here.
            </p>
          </div>
        ) : (
          <>
            {/* Summary Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                background: 'white',
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#3b82f6' }}>
                  {totalWords}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>
                  Words Practiced
                </div>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#10b981' }}>
                  {masteredWords}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>
                  Mastered (≥80%)
                </div>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#f59e0b' }}>
                  {needsPractice}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>
                  Needs Practice
                </div>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#8b5cf6' }}>
                  {totalExposures}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>
                  Total Exposures
                </div>
              </div>
            </div>

            {/* Word Details Table */}
            <div style={{
              background: 'white',
              borderRadius: '1rem',
              padding: '1.5rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              overflowX: 'auto'
            }}>
              <h2 style={{ 
                fontSize: '1.5rem', 
                fontWeight: 'bold', 
                marginBottom: '1.5rem',
                color: '#1e293b'
              }}>
                Word Details
              </h2>
              
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                    <th style={{ 
                      textAlign: 'left', 
                      padding: '1rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#64748b'
                    }}>Word</th>
                    <th style={{ 
                      textAlign: 'center', 
                      padding: '1rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#64748b'
                    }}>Shown</th>
                    <th style={{ 
                      textAlign: 'center', 
                      padding: '1rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#64748b'
                    }}>Correct</th>
                    <th style={{ 
                      textAlign: 'center', 
                      padding: '1rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#64748b'
                    }}>Incorrect</th>
                    <th style={{ 
                      textAlign: 'center', 
                      padding: '1rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#64748b'
                    }}>Success Rate</th>
                    <th style={{ 
                      textAlign: 'left', 
                      padding: '1rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#64748b'
                    }}>Last Reviewed</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.map((word) => (
                    <tr key={word.wordId} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ 
                        padding: '1rem',
                        fontSize: '1.125rem',
                        fontWeight: '600',
                        fontFamily: 'Georgia, "Times New Roman", serif'
                      }}>
                        {word.word}
                      </td>
                      <td style={{ 
                        textAlign: 'center',
                        padding: '1rem',
                        fontSize: '1rem'
                      }}>
                        {word.timesShown}
                      </td>
                      <td style={{ 
                        textAlign: 'center',
                        padding: '1rem',
                        fontSize: '1rem',
                        color: '#10b981'
                      }}>
                        {word.timesCorrect}
                      </td>
                      <td style={{ 
                        textAlign: 'center',
                        padding: '1rem',
                        fontSize: '1rem',
                        color: '#ef4444'
                      }}>
                        {word.timesIncorrect}
                      </td>
                      <td style={{ 
                        textAlign: 'center',
                        padding: '1rem'
                      }}>
                        <div style={{
                          display: 'inline-block',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          background: word.successRate >= 80 ? '#dcfce7' : 
                                    word.successRate >= 50 ? '#fef3c7' : '#fee2e2',
                          color: word.successRate >= 80 ? '#166534' : 
                                word.successRate >= 50 ? '#92400e' : '#991b1b'
                        }}>
                          {word.successRate}%
                        </div>
                      </td>
                      <td style={{ 
                        padding: '1rem',
                        fontSize: '0.875rem',
                        color: '#64748b'
                      }}>
                        {word.lastReviewed 
                          ? new Date(word.lastReviewed).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: 'numeric',
                              minute: '2-digit'
                            })
                          : 'Never'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}