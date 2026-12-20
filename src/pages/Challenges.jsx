import { useState } from 'react';
import { CheckCircle2, Trophy, Zap } from 'lucide-react';
import { CHALLENGES } from '../data/challenges';
import { useAuth } from '../context/AuthContext';
import CodePlayground from '../components/editor/CodePlayground';

export default function Challenges() {
  const { completedChallenges, completeChallenge } = useAuth();
  const [activeId, setActiveId] = useState(CHALLENGES[0].id);
  const active = CHALLENGES.find((c) => c.id === activeId) || CHALLENGES[0];

  const [codes, setCodes] = useState(() =>
    Object.fromEntries(CHALLENGES.map((c) => [c.id, c.starterCode]))
  );
  const [statusMsg, setStatusMsg] = useState('');

  const handleSelect = (challenge) => {
    setActiveId(challenge.id);
    setStatusMsg('');
  };

  const handleRunComplete = (result) => {
    const output = (result?.stdout || '').trim();
    if (!result?.stderr && output === active.expectedOutput) {
      setStatusMsg(`Passed! Expected output "${active.expectedOutput}" matched.`);
      completeChallenge(active.id, active.xp, codes[active.id]);
    } else if (result?.stderr) {
      setStatusMsg('Fix the error in your code and run again.');
    } else {
      setStatusMsg(`Expected "${active.expectedOutput}", but got "${output || '(empty)'}".`);
    }
  };

  const isSolved = completedChallenges.includes(active.id);

  return (
    <main className="container" style={{ padding: '32px 18px 48px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <Trophy size={26} color="var(--accent-amber)" />
        <h1 style={{ fontSize: '1.9rem' }}>Coding Challenges</h1>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
        Solve problems, match the expected output, and earn bonus XP.
      </p>

      <div className="lesson-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {CHALLENGES.map((ch) => {
            const solved = completedChallenges.includes(ch.id);
            const selected = ch.id === active.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelect(ch)}
                className="card"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: 14,
                  borderColor: selected ? 'var(--accent-indigo)' : solved ? 'var(--accent-green)' : 'var(--border)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    {ch.language} • {ch.difficulty}
                  </span>
                  {solved && <CheckCircle2 size={15} color="#10b981" />}
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 4 }}>{ch.title}</div>
                <span className="badge badge-amber"><Zap size={11} /> +{ch.xp} XP</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              <h2 style={{ fontSize: '1.35rem' }}>{active.title}</h2>
              {isSolved && <span className="badge badge-green"><CheckCircle2 size={13} /> Solved</span>}
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 10 }}>{active.prompt}</p>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Expected Output: <span className="code-inline">{active.expectedOutput}</span>
            </div>
            {statusMsg && (
              <div style={{
                marginTop: 12,
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: statusMsg.startsWith('Passed') ? 'rgba(16, 185, 129, 0.14)' : 'rgba(245, 158, 11, 0.14)',
                color: statusMsg.startsWith('Passed') ? '#6ee7b7' : '#fcd34d',
                fontSize: '0.88rem',
                fontWeight: 600
              }}>
                {statusMsg}
              </div>
            )}
          </div>

          <CodePlayground
            key={active.id}
            languageSlug={active.language}
            code={codes[active.id]}
            onChange={(val) => setCodes((prev) => ({ ...prev, [active.id]: val }))}
            starterCode={active.starterCode}
            onRunComplete={handleRunComplete}
          />
        </div>
      </div>
    </main>
  );
}
