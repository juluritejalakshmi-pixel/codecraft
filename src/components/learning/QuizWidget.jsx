import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function QuizWidget({ quiz, editorCode, alreadyCompleted, onPass }) {
  const [selected, setSelected] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const [userCode, setUserCode] = useState('');
  const [codeSubmitted, setCodeSubmitted] = useState(false);

  if (!quiz) return null;

  const isQuizCorrect = selected === quiz.correctIndex;
  const hasCode = userCode.trim().length > 0;

  const handleCheckAnswer = () => {
    if (selected === null) return;
    setQuizSubmitted(true);
    if (selected === quiz.correctIndex && codeSubmitted && hasCode && onPass) {
      onPass(userCode);
    }
  };

  const handleSubmitCode = () => {
    if (!hasCode) return;
    setCodeSubmitted(true);
    if (quizSubmitted && isQuizCorrect && onPass) {
      onPass(userCode);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
      {/* Card 1: Quick Quiz */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h3 style={{ fontSize: '1.05rem' }}>Quick Quiz</h3>
          {alreadyCompleted && <span className="badge badge-green">Completed</span>}
        </div>

        <p style={{ marginBottom: 14, color: 'var(--text-primary)' }}>{quiz.question}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {quiz.options.map((opt, idx) => {
            const picked = selected === idx;
            let borderColor = 'var(--border)';
            if (quizSubmitted && idx === quiz.correctIndex) borderColor = 'var(--accent-green)';
            else if (quizSubmitted && picked && !isQuizCorrect) borderColor = 'var(--accent-red)';
            else if (picked) borderColor = 'var(--accent-indigo)';

            return (
              <button
                key={idx}
                type="button"
                onClick={() => { if (!quizSubmitted) setSelected(idx); }}
                style={{
                  textAlign: 'left',
                  padding: '11px 14px',
                  borderRadius: 'var(--radius-sm)',
                  background: picked ? 'rgba(99, 102, 241, 0.14)' : 'var(--bg-secondary)',
                  border: `1px solid ${borderColor}`,
                  color: 'var(--text-primary)',
                  cursor: quizSubmitted ? 'default' : 'pointer'
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {!quizSubmitted ? (
          <button
            type="button"
            onClick={handleCheckAnswer}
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
            background: isQuizCorrect ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start'
          }}>
            {isQuizCorrect ? <CheckCircle2 size={18} color="#10b981" /> : <XCircle size={18} color="#ef4444" />}
            <div style={{ fontSize: '0.9rem' }}>
              <strong>{isQuizCorrect ? 'Correct!' : 'Not quite.'}</strong> {quiz.explanation}
              {!isQuizCorrect && (
                <div style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => { setQuizSubmitted(false); setSelected(null); }}
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Card 2: Your Code */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h3 style={{ fontSize: '1.05rem' }}>Your Code</h3>
          {editorCode && !codeSubmitted && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setUserCode(editorCode)}
            >
              Copy from Editor
            </button>
          )}
        </div>

        <textarea
          className="input"
          rows={4}
          value={userCode}
          onChange={(e) => { if (!codeSubmitted) setUserCode(e.target.value); }}
          placeholder="Paste or type your code here..."
          style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem', resize: 'vertical' }}
        />

        {!codeSubmitted ? (
          <button
            type="button"
            onClick={handleSubmitCode}
            disabled={!hasCode}
            className="btn btn-primary btn-sm"
            style={{ marginTop: 12 }}
          >
            Submit Code
          </button>
        ) : (
          <div style={{
            marginTop: 12,
            padding: 12,
            borderRadius: 'var(--radius-sm)',
            background: 'rgba(16, 185, 129, 0.12)',
            display: 'flex',
            gap: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: '0.9rem' }}>
              <CheckCircle2 size={18} color="#10b981" />
              <span><strong>Code submitted!</strong></span>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setCodeSubmitted(false)}
            >
              Edit Code
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
