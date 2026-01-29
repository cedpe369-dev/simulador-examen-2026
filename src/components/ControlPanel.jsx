import React, { useState } from 'react';

export const ControlPanel = ({ actions, stats }) => {
    const [safeCount, setSafeCount] = useState(20);

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <div className="flex-col gap-md">

                {/* Strategy Section */}
                <div style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Estrategia Probabilística</h3>
                    <div className="flex-between mobile-col gap-md">
                        <div className="flex-center gap-sm" style={{ flexWrap: 'wrap' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Simular Aciertos Seguros:</span>
                            <input
                                type="number"
                                className="input-glass"
                                style={{ width: '80px' }}
                                value={safeCount}
                                onChange={(e) => {
                                    const val = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
                                    setSafeCount(val);
                                    if (actions.setSafeCount) actions.setSafeCount(val);
                                }}
                            />
                        </div>

                        <button className="btn btn-danger" onClick={actions.resetExam}>
                            Reiniciar Examen
                        </button>
                    </div>
                </div>

                {/* Global Elimination */}
                {/* Incorrect Option Elimination */}
                <div style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Eliminar Opciones Incorrectas</h3>
                    <div className="flex-center gap-sm">
                        {[1, 2, 3, 4].map(level => {
                            const isActive = stats.eliminationLevel === level;
                            return (
                                <button
                                    key={level}
                                    className={`btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{
                                        width: '60px', height: '50px',
                                        border: isActive ? '2px solid var(--color-accent)' : ''
                                    }}
                                    onClick={() => actions.setEliminationStrategy(isActive ? 0 : level)}
                                >
                                    -{level}
                                </button>
                            )
                        })}
                        <button
                            className="btn btn-secondary"
                            style={{ fontSize: '0.8rem' }}
                            onClick={() => actions.setEliminationStrategy(0)}
                        >
                            Reset
                        </button>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', textAlign: 'center' }}>
                        {stats.eliminationLevel === 4 ? "¡Solo queda la correcta! (100% Probabilidad)" :
                            stats.eliminationLevel > 0 ? `Se eliminan ${stats.eliminationLevel} incorrectas por pregunta.` :
                                "Selecciona cuántas opciones eliminar."}
                    </p>
                </div>

                {/* Bulk Actions */}
                <div>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--color-text-muted)' }}>Acciones Masivas (Rellenar Vacías)</h3>
                    <div className="flex-center mobile-col gap-sm" style={{ flexWrap: 'wrap', justifyContent: 'flex-start' }}>
                        <button className="btn btn-secondary" onClick={actions.fillRandomly}>
                            🎲 Aleatorio
                        </button>
                        <div style={{ width: '1px', height: '30px', background: 'var(--glass-border)', margin: '0 0.5rem' }}></div>
                        {['A', 'B', 'C', 'D', 'E'].map(opt => (
                            <button
                                key={opt}
                                className="btn btn-secondary"
                                style={{ minWidth: '50px' }}
                                onClick={() => actions.fillWithOption(opt)}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};
