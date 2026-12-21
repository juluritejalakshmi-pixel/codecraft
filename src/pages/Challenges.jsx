import { useState } from 'react';
import {
  CheckCircle2,
  Trophy,
  Zap,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Layers,
  Square,
  CheckSquare
} from 'lucide-react';
import { CHALLENGES } from '../data/challenges';
import { useAuth } from '../context/AuthContext';
import CodePlayground from '../components/editor/CodePlayground';

const getType = (ch) => (ch.type === 'mini-project' ? 'mini-project' : 'challenge');

const LANGUAGE_LABELS = {
  all: 'All Languages',
  c: 'C',
  cpp: 'C++',
  python: 'Python',
  javascript: 'JavaScript',
  java: 'Java',
  html: 'HTML',
  css: 'CSS'
};

const formatLang = (lang) => LANGUAGE_LABELS[lang] || lang.toUpperCase();

const LANGUAGE_FILTERS = ['all', ...Array.from(new Set(CHALLENGES.map((c) => c.language)))];

const TYPE_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'challenge', label: 'Challenges' },
  { value: 'mini-project', label: 'Mini-Projects' }
];

export default function Challenges() {
  const { completedChallenges, completeChallenge } = useAuth();
  const [activeId, setActiveId] = useState(CHALLENGES[0].id);
  const [typeFilter, setTypeFilter] = useState('all');
  const [langFilter, setLangFilter] = useState('all');
  const [showHint, setShowHint] = useState(false);
  const [showSteps, setShowSteps] = useState(true);
  const [checkedSteps, setCheckedSteps] = useState({});

  const [codes, setCodes] = useState(() =>
    Object.fromEntries(CHALLENGES.map((c) => [c.id, c.starterCode]))
  );
  const [statusMsg, setStatusMsg] = useState('');

  const filteredChallenges = CHALLENGES.filter((ch) => {
    const matchesType = typeFilter === 'all' || getType(ch) === typeFilter;
    const matchesLang = langFilter === 'all' || ch.language === langFilter;
    return matchesType && matchesLang;
  });

  const active = CHALLENGES.find((c) => c.id === activeId) || CHALLENGES[0];
  const currentCode = codes[active.id] ?? active.starterCode;
  const isSolved = completedChallenges.includes(active.id);
  const isMiniProject = getType(active) === 'mini-project';
  const solvedCount = CHALLENGES.filter((c) => completedChallenges.includes(c.id)).length;

  const activeSteps = Array.isArray(active.steps) ? active.steps : [];
  const activeStepMap = checkedSteps[active.id] || {};
  const completedStepCount = activeSteps.filter((_, i) => activeStepMap[i]).length;

  const handleSelect = (challenge) => {
    setActiveId(challenge.id);
    setStatusMsg('');
    setShowHint(false);
    setShowSteps(true);
  };

  const toggleStep = (challengeId, stepIndex) => {
    setCheckedSteps((prev) => {
      const current = prev[challengeId] || {};
      return {
        ...prev,
        [challengeId]: {
          ...current,
          [stepIndex]: !current[stepIndex]
        }
      };
    });
  };

  const handleRunComplete = (result) => {
    const output = (result?.stdout || '').replace(/\r\n/g, '\n').trim();
    const stderr = (result?.stderr || '').trim();

    if (!stderr && output === active.expectedOutput) {
      setStatusMsg(`Passed! Expected output "${active.expectedOutput}" matched.`);
      completeChallenge(active.id, active.xp, currentCode);
    } else if (stderr) {
      setStatusMsg('Fix the error in your code and run again.');
    } else {
      setStatusMsg(`Expected "${active.expectedOutput}", but got "${output || '(empty)'}".`);
    }
  };

  const chipStyle = (selected) => ({
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '0.82rem',
    fontWeight: 600,
    padding: '6px 12px',
    borderRadius: '999px',
    border: `1px solid ${selected ? 'var(--accent-indigo)' : 'var(--border)'}`,
    background: selected ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
    color: selected ? '#c7d2fe' : 'var(--text-secondary)'
  });

  const miniProjectBadgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: '0.7rem',
    fontWeight: 700,
    padding: '2px 8px',
    borderRadius: '999px',
    background: 'rgba(99, 102, 241, 0.18)',
    color: '#a5b4fc',
    border: '1px solid rgba(99, 102, 241, 0.35)'
  };

  return (
    <main className="container" style={{ padding: '32px 18px 48px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Trophy size={26} color="var(--accent-amber)" />
          <h1 style={{ fontSize: '1.9rem' }}>Coding Challenges</h1>
        </div>
        <span className="badge badge-green">
          <CheckCircle2 size={13} /> {solvedCount} / {CHALLENGES.length} Solved
        </span>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
        Solve problems and guided mini-projects, match the expected output, and earn bonus XP.
      </p>

      {/* Filters */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setTypeFilter(f.value)}
              style={chipStyle(typeFilter === f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {LANGUAGE_FILTERS.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLangFilter(lang)}
              style={chipStyle(langFilter === lang)}
            >
              {formatLang(lang)}
            </button>
          ))}
        </div>
      </div>

      <div className="lesson-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filteredChallenges.length === 0 ? (
            <div className="card" style={{ padding: 16, textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 10 }}>
                No challenges match these filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTypeFilter('all');
                  setLangFilter('all');
                }}
                style={chipStyle(true)}
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredChallenges.map((ch) => {
              const solved = completedChallenges.includes(ch.id);
              const selected = ch.id === active.id;
              const isMP = getType(ch) === 'mini-project';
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
                    color: 'inherit',
                    fontFamily: 'inherit',
                    borderColor: selected ? 'var(--accent-indigo)' : solved ? 'var(--accent-green)' : 'var(--border)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      {ch.language} • {ch.difficulty}
                    </span>
                    {solved && <CheckCircle2 size={15} color="#10b981" />}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 6 }}>{ch.title}</div>
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                    <span className="badge badge-amber"><Zap size={11} /> +{ch.xp} XP</span>
                    {isMP && (
                      <span style={miniProjectBadgeStyle}>
                        <Layers size={10} /> Mini-Project
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ fontSize: '1.35rem' }}>{active.title}</h2>
                {isMiniProject && (
                  <span style={miniProjectBadgeStyle}>
                    <Layers size={11} /> Mini-Project
                  </span>
                )}
              </div>
              {isSolved && <span className="badge badge-green"><CheckCircle2 size={13} /> Solved</span>}
            </div>

            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span>{formatLang(active.language)} • {active.difficulty}</span>
              <span className="badge badge-amber"><Zap size={11} /> +{active.xp} XP</span>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>{active.prompt}</p>

            {/* Step Checklist */}
            {activeSteps.length > 0 && (
              <div style={{
                marginBottom: 12,
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden'
              }}>
                <button
                  type="button"
                  onClick={() => setShowSteps((s) => !s)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    background: 'rgba(99, 102, 241, 0.08)',
                    border: 'none',
                    color: 'inherit',
                    fontFamily: 'inherit',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  <span>Steps ({completedStepCount}/{activeSteps.length})</span>
                  {showSteps ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {showSteps && (
                  <div style={{ display: 'flex', flexDirection: 'column', padding: '6px 8px', gap: 4 }}>
                    {activeSteps.map((step, idx) => {
                      const done = !!activeStepMap[idx];
                      return (
                        <button
                          key={`${active.id}-step-${idx}`}
                          type="button"
                          onClick={() => toggleStep(active.id, idx)}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 8,
                            width: '100%',
                            textAlign: 'left',
                            padding: '8px 6px',
                            border: 'none',
                            borderRadius: 'var(--radius-sm)',
                            background: done ? 'rgba(16, 185, 129, 0.08)' : 'transparent',
                            color: done ? 'var(--text-muted)' : 'var(--text-secondary)',
                            textDecoration: done ? 'line-through' : 'none',
                            fontFamily: 'inherit',
                            fontSize: '0.86rem',
                            lineHeight: 1.4,
                            cursor: 'pointer'
                          }}
                        >
                          {done ? (
                            <CheckSquare size={16} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />
                          ) : (
                            <Square size={16} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} />
                          )}
                          <span>{step}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Hint Toggle */}
            {active.hint && (
              <div style={{ marginBottom: 12 }}>
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    background: 'rgba(245, 158, 11, 0.1)',
                    color: '#fcd34d'
                  }}
                >
                  <Lightbulb size={14} />
                  {showHint ? 'Hide Hint' : 'Show Hint'}
                  {showHint ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {showHint && (
                  <div style={{
                    marginTop: 8,
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.25)',
                    color: '#fde68a',
                    fontSize: '0.84rem',
                    fontFamily: 'monospace',
                    wordBreak: 'break-word',
                    overflowX: 'auto'
                  }}>
                    {active.hint}
                  </div>
                )}
              </div>
            )}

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
            code={currentCode}
            onChange={(val) => setCodes((prev) => ({ ...prev, [active.id]: val }))}
            starterCode={active.starterCode}
            onRunComplete={handleRunComplete}
          />
        </div>
      </div>
    </main>
  );
}
