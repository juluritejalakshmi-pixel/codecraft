import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function QuizWidget({ quiz, alreadyCompleted, onPass }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  if (!quiz) return null;

  const isCorrect = selected === quiz.correctIndex;

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === quiz.correctIndex && onPass) {
      onPass();
    }
  };

  return (
    <div className="card" style={{ marginTop: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <h3 style={{ fontSize: '1.05rem' }}>Quick Quiz</h3>
        {alreadyCompleted && <span className="badge badge-green">Completed</span>}
      </div>
      <p style={{ marginBottom: 14, color: 'var(--text-primary)' }}>{quiz.question}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {quiz.options.map((opt, idx) => {
          const picked = selected === idx;
          let borderColor = 'var(--border)';
          if (submitted && idx === quiz.correctIndex) borderColor = 'var(--accent-green)';
          else if (submitted && picked && !isCorrect) borderColor = 'var(--accent-red)';
          else if (picked) borderColor = 'var(--accent-indigo)';

          return (
            <button
              key={idx}
              type="button"
              onClick={() => { if (!submitted) setSelected(idx); }}
              style={{
                textAlign: 'left',
                padding: '11px 14px',
                borderRadius: 'var(--radius-sm)',
                background: picked ? 'rgba(99, 102, 241, 0.14)' : 'var(--bg-secondary)',
                border: `1px solid ${borderColor}`,
                color: 'var(--text-primary)',
                cursor: submitted ? 'default' : 'pointer'
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {!submitted ? (
        <button
          type="button"
          onClick={handleSubmit}
          disabled={selected === null}
          className="btn btn-primary btn-sm"
          style={{ marginTop: 14 }}
        >
          Check Answer
        </button>
      ) : (
        <div style={{
          marginTop: 14,
          padding: 12,
          borderRadius: 'var(--radius-sm)',
          background: isCorrect ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start'
        }}>
          {isCorrect ? <CheckCircle2 size={18} color="#10b981" /> : <XCircle size={18} color="#ef4444" />}
          <div style={{ fontSize: '0.9rem' }}>
            <strong>{isCorrect ? 'Correct!' : 'Not quite.'}</strong> {quiz.explanation}
            {!isCorrect && (
              <div style={{ marginTop: 8 }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setSubmitted(false); setSelected(null); }}>
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
