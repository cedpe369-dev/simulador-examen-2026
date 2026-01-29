import React from 'react';

export const QuestionGrid = ({ questions, onSelect }) => {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem'
        }}>
            {questions.map(q => (
                <QuestionCard
                    key={q.id}
                    question={q}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
};

const QuestionCard = ({ question, onSelect }) => {
    const options = ['A', 'B', 'C', 'D', 'E'];

    return (
        <div className="glass-panel" style={{ padding: '1rem', position: 'relative', overflow: 'hidden' }}>
            {/* Status indicator strip */}
            <div style={{
                position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px',
                background: question.selectedOption ? 'var(--color-primary)' : 'transparent'
            }} />

            <div className="flex-between" style={{ marginBottom: '0.8rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--color-text-muted)' }}>Pregunta {question.id}</span>
                {question.selectedOption && (
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                        Marcada: {question.selectedOption}
                    </span>
                )}
            </div>

            <div className="flex-center gap-xs" style={{ justifyContent: 'space-between' }}>
                {options.map(opt => {
                    const isSelected = question.selectedOption === opt;
                    const isEliminated = question.eliminatedOptions && question.eliminatedOptions.includes(opt);

                    return (
                        <button
                            key={opt}
                            onClick={() => !isEliminated && onSelect(question.id, opt)}
                            disabled={isEliminated}
                            style={{
                                flex: 1,
                                height: '40px',
                                border: isSelected ? '1px solid var(--color-primary)' : '1px solid var(--glass-border)',
                                background: isSelected
                                    ? 'rgba(var(--primary-hue), 0.2)'
                                    : (isEliminated ? 'rgba(0,0,0,0.2)' : 'transparent'),
                                color: isSelected
                                    ? 'var(--color-primary)'
                                    : (isEliminated ? 'var(--color-text-muted)' : 'var(--color-text-main)'),
                                borderRadius: 'var(--radius-sm)',
                                cursor: isEliminated ? 'not-allowed' : 'pointer',
                                opacity: isEliminated ? 0.3 : 1,
                                textDecoration: isEliminated ? 'line-through' : 'none',
                                fontWeight: isSelected ? 700 : 400,
                                position: 'relative',
                                transition: 'all 0.1s'
                            }}
                        >
                            {opt}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
