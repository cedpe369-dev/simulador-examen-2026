import React, { useState, useEffect } from 'react';
import { useExamEngine } from './hooks/useExamEngine';
import { Dashboard } from './components/Dashboard';
import { ControlPanel } from './components/ControlPanel';
import { QuestionGrid } from './components/QuestionGrid';



function App() {
  const { questions, stats, actions } = useExamEngine();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }, [isDark]);

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>

      {/* Header */}
      <header className="flex-between mobile-col" style={{ marginBottom: '2rem', padding: '1rem 0', borderBottom: '1px solid var(--glass-border)' }}>
        <div className="flex-center gap-sm">
          <div style={{ width: '40px', height: '40px', background: 'var(--color-primary)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
            🚀
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Simulador Examen</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Estrategia Probabilística</p>
          </div>
        </div>
        <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span>Total Preguntas: 100</span>
          <button
            onClick={() => setIsDark(!isDark)}
            style={{
              background: 'transparent',
              border: '1px solid var(--glass-border)',
              padding: '0.5rem',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '1.2rem',
              lineHeight: 1
            }}
            title={isDark ? "Cambiar a Tema Claro" : "Cambiar a Tema Oscuro"}
          >
            {isDark ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Dashboard stats={stats} />

        <ControlPanel actions={actions} stats={stats} />

        <div className="flex-between mobile-col" style={{ marginBottom: '1rem' }}>
          <div className="flex-center gap-md">
            <h2 style={{ fontSize: '1.2rem', color: isDark ? 'white' : 'var(--color-text-main)' }}>Hoja de Respuestas</h2>
            <div style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)' }}>
              {stats.answered} / 100
            </div>
          </div>
        </div>

        <QuestionGrid
          questions={questions}
          onSelect={actions.selectOption}
        />
      </main>

    </div>
  );
}

export default App;
