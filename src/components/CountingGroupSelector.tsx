import { countingGroups } from '../data/countingGroups';

interface CountingGroupSelectorProps {
  onSelectGroup: (groupId: string) => void;
  onBack: () => void;
}

export default function CountingGroupSelector({ onSelectGroup, onBack }: CountingGroupSelectorProps) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #000000 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '1.5rem',
          boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
          padding: '3rem',
          maxWidth: '600px',
          width: '100%',
        }}
      >
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center' }}>
          Choose a Counting Group
        </h2>
        <p style={{ fontSize: '1rem', color: '#64748b', marginBottom: '2rem', textAlign: 'center' }}>
          Each group has 5 exercises to practice
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          {countingGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => onSelectGroup(group.id)}
              style={{
                padding: '1.5rem',
                background: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem' }}>
                {group.name}
              </div>
              <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.9)' }}>
                {group.description}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={onBack}
          style={{
            width: '100%',
            padding: '1rem',
            fontSize: '1.125rem',
            fontWeight: 600,
            borderRadius: '12px',
            border: '2px solid #cbd5e1',
            background: 'white',
            color: '#64748b',
            cursor: 'pointer',
          }}
        >
          ← Back to Menu
        </button>
      </div>
    </div>
  );
}