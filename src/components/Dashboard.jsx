import React from 'react';

export const Dashboard = ({ stats }) => {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <div className="flex-between mobile-col gap-md">

                {/* Score Section */}
                <div className="flex-col gap-sm">
                    <h2 style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        Puntaje Actual
                    </h2>
                    <div className="flex-center gap-md">
                        <div className="flex-col">
                            <span style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1, color: 'var(--color-primary)' }}>
                                {stats.scoreBase20}
                            </span>
                            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Base 20</span>
                        </div>

                        <div style={{ width: '1px', height: '50px', background: 'var(--glass-border)' }}></div>

                        <div className="flex-col">
                            <span style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, color: 'white' }}>
                                {stats.scoreBase100}
                            </span>
                            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Base 100</span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem' }}>
                    <StatBox label="Seguras (100%)" value={stats.safeCorrect} color="var(--color-primary)" />
                    <StatBox label="Prob. Acierto" value={stats.probCorrect} color="var(--color-success)" />
                    <StatBox label="Prob. Error" value={stats.probIncorrect} color="var(--color-error)" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '0.5rem' }}>
                    <StatBox label="Total Respondidas" value={stats.answered} color="var(--color-text-main)" />
                    <StatBox label="Total Restantes" value={stats.remaining} color="var(--color-text-muted)" />
                </div>

                {/* Advanced Probability Stats */}
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', width: '100%' }}>
                    <h3 style={{ fontSize: '1rem', color: 'var(--color-text-muted)', marginBottom: '1rem', textAlign: 'center' }}>
                        Estadística Predictiva (Si adivinas el resto)
                    </h3>
                    <div className="flex-center gap-md mobile-col">
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-accent)' }}>
                                {stats.avgProbability}%
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Prob. Acierto Promedio</div>
                        </div>
                        <div style={{ width: '1px', height: '40px', background: 'var(--glass-border)' }}></div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                                {stats.projectedScore} pts
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Puntaje Esperado Final</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

const StatBox = ({ label, value, color }) => (
    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.8rem', borderRadius: 'var(--radius-md)', minWidth: '120px' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.2rem' }}>{label}</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 700, color }}>{value}</div>
    </div>
);
