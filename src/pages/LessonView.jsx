import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, Lock, Play, Terminal, Zap } from 'lucide-react';
import { getLanguageBySlug } from '../data/languages';
import { COURSE_LESSONS } from '../data/courses';
import { useAuth } from '../context/AuthContext';
import { buildWebPreviewDoc, executeCodeRemote, isWebLanguage } from '../lib/codeRunner';
import CodePlayground from '../components/editor/CodePlayground';
import QuizWidget from '../components/learning/QuizWidget';

function OutputBox({ output, label = 'Output' }) {
  if (!output) return null;

  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
        <Terminal size={13} /> {label}
      </div>
      {output.type === 'html' ? (
        <iframe
          title={label}
          srcDoc={output.content}
          sandbox="allow-scripts"
          style={{
            width: '100%',
            minHeight: 160,
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            background: '#fff',
          }}
        />
      ) : (
        <pre
          style={{
            background: '#050810',
            border: `1px solid ${output.isError ? '#f87171' : 'var(--border)'}`,
            borderRadius: 'var(--radius-sm)',
            padding: 10,
            overflowX: 'auto',
            fontSize: '0.82rem',
            fontFamily: 'JetBrains Mono, monospace',
            color: output.isError ? '#f87171' : '#34d399',
            lineHeight: 1.5,
            margin: 0,
            whiteSpace: 'pre-wrap',
          }}
        >
          {output.content}
        </pre>
      )}
    </div>
  );
}

export default function LessonView() {
  const { slug, lessonId } = useParams();
  const lang = getLanguageBySlug(slug);
  const lessons = COURSE_LESSONS[lang.slug] || [];
  const currentIndex = Math.max(0, lessons.findIndex((l) => l.id === lessonId));
  const lesson = lessons[currentIndex] || lessons[0];
  const nextLesson = lessons[currentIndex + 1];

  const { completedLessons = [], completeLesson, lastLesson, draftCode, saveLessonPosition } = useAuth() || {};
  const safeCompleted = Array.isArray(completedLessons) ? completedLessons : [];
  const isCompleted = lesson ? safeCompleted.includes(lesson.id) : false;

  const [code, setCode] = useState(lesson?.starterCode || '');
  const [activeLine, setActiveLine] = useState(null);
  const [mobileTab, setMobileTab] = useState('learn');

  // Step 2 (Quiz) & Step 3 (Your Own Code) completion tracking
  const [quizPassed, setQuizPassed] = useState(isCompleted);
  const [ownCode, setOwnCode] = useState('');
  const [ownOutput, setOwnOutput] = useState(null);
  const [runningOwnCode, setRunningOwnCode] = useState(false);
  const [ownCodeSubmitted, setOwnCodeSubmitted] = useState(isCompleted);
  const [ownCodeError, setOwnCodeError] = useState('');

  useEffect(() => {
    const done = lesson ? safeCompleted.includes(lesson.id) : false;
    const savedDraft = lastLesson?.lessonId === lesson?.id ? draftCode : '';
    setCode(savedDraft || lesson?.starterCode || '');
    if (saveLessonPosition) saveLessonPosition(lang.slug, lesson?.id, savedDraft || lesson?.starterCode || '');
    setMobileTab('learn');
    setQuizPassed(done);
    setOwnCode('');
    setOwnOutput(null);
    setRunningOwnCode(false);
    setOwnCodeSubmitted(done);
    setOwnCodeError('');
  }, [lesson?.id]);

  const handleCodeChange = (nextCode) => {
    setCode(nextCode);
    if (saveLessonPosition) saveLessonPosition(lang.slug, lesson?.id, nextCode);
  };

  if (!lesson) {
    return (
      <main className="container" style={{ padding: '48px 18px' }}>
        <p>Lesson not found.</p>
        <Link to="/courses" className="btn btn-secondary" style={{ marginTop: 12 }}>Back to Courses</Link>
      </main>
    );
  }

  const executePracticeCode = async (source) => {
    setRunningOwnCode(true);
    setOwnOutput(null);

    try {
      if (isWebLanguage(lang.slug)) {
        if (lang.slug === 'javascript') {
          const logs = [];
          const customConsole = {
            log: (...args) =>
              logs.push(
                args
                  .map((arg) => (typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)))
                  .join(' ')
              ),
            error: (...args) => logs.push('Error: ' + args.map(String).join(' ')),
            warn: (...args) => logs.push('Warning: ' + args.map(String).join(' ')),
          };
          try {
            const fn = new Function('console', source);
            const result = fn(customConsole);
            if (logs.length === 0 && result !== undefined) logs.push(String(result));
            setOwnOutput({
              type: 'text',
              content: logs.length > 0 ? logs.join('\n') : '(Code ran with no output)',
              isError: false,
            });
          } catch (err) {
            setOwnOutput({ type: 'text', content: `Error: ${err.message}`, isError: true });
          }
        } else {
          const doc = buildWebPreviewDoc(lang.slug, source);
          setOwnOutput({ type: 'html', content: doc });
        }
      } else {
        const result = await executeCodeRemote(lang.slug, source);
        const stdout = result?.stdout || '';
        const stderr = result?.stderr || '';
        if (stderr) {
          setOwnOutput({ type: 'text', content: stderr, isError: true });
        } else {
          setOwnOutput({
            type: 'text',
            content: stdout || '(Code ran with no output)',
            isError: false,
          });
        }
      }
    } catch (err) {
      setOwnOutput({
        type: 'text',
        content: `Error: ${err?.message || 'Failed to run code.'}`,
        isError: true,
      });
    } finally {
      setRunningOwnCode(false);
    }
  };

  const handleRunOwnCode = async () => {
    setOwnCodeError('');
    const trimmed = ownCode.trim();
    if (!trimmed) {
      setOwnCodeError('Write or paste some code first to see its output.');
      return;
    }
    await executePracticeCode(trimmed);
  };

  const handleQuizPass = () => {
    setQuizPassed(true);
    if (ownCodeSubmitted && completeLesson) {
      completeLesson(lesson.id, lang.slug, lesson.xp, ownCode || code);
    }
  };

  const handleSubmitOwnCode = async (e) => {
    e.preventDefault();
    setOwnCodeError('');
    const trimmed = ownCode.trim();

    if (trimmed.length < 10) {
      setOwnCodeError('Please write or paste your own code (at least 10 characters) related to this topic.');
      return;
    }

    if (lesson.starterCode && trimmed === lesson.starterCode.trim()) {
      setOwnCodeError('Please modify or write your own code instead of pasting the starter code as-is.');
      return;
    }

    await executePracticeCode(trimmed);
    setOwnCodeSubmitted(true);
    if (quizPassed && completeLesson) {
      completeLesson(lesson.id, lang.slug, lesson.xp, trimmed);
    }
  };

  const canGoNext = isCompleted || (quizPassed && ownCodeSubmitted);

  return (
    <main className="container" style={{ padding: '18px 12px 98px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <Link to={`/courses/${lang.slug}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> {lang.name}
        </Link>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span className="badge badge-amber"><Zap size={12} /> {lesson.xp} XP</span>
          {canGoNext && <span className="badge badge-green"><CheckCircle2 size={12} /> Done</span>}
        </div>
      </div>

      <div className="mobile-tabs">
        <button
          type="button"
          className={mobileTab === 'learn' ? 'active' : ''}
          onClick={() => setMobileTab('learn')}
        >
          Lesson & Quiz
        </button>
        <button
          type="button"
          className={mobileTab === 'code' ? 'active' : ''}
          onClick={() => setMobileTab('code')}
        >
          Code Editor
        </button>
      </div>

      <div className="lesson-split">
        <div className={mobileTab !== 'learn' ? 'hide-mobile-panel' : ''}>
          {/* Step 1: Lesson Explanation */}
          <div className="card">
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 4 }}>{lesson.chapter}</div>
            <h1 style={{ fontSize: '1.4rem', marginBottom: 10 }}>{lesson.title}</h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '0.94rem' }}>{lesson.content}</p>

            {lesson.isMiniProject && lesson.projectSteps?.length > 0 && (
              <div style={{ marginTop: 16, display: 'grid', gap: 8 }}>
                <h3 style={{ fontSize: '1rem', margin: 0 }}>Mini-Project Steps</h3>
                {lesson.projectSteps.map((step, idx) => (
                  <div key={step.title} className="card" style={{ padding: 10, margin: 0, borderColor: 'var(--border)' }}>
                    <strong style={{ fontSize: '0.88rem' }}>{idx + 1}. {step.title}</strong>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: 3 }}>{step.detail}</div>
                  </div>
                ))}
              </div>
            )}

            {lesson.exampleCode && (
              <div style={{ marginTop: 16 }}>
                <h3 style={{ fontSize: '1rem', marginBottom: 8 }}>Example Program</h3>
                <pre style={{
                  background: '#080c14',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: 12,
                  overflowX: 'auto',
                  fontSize: '0.82rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  color: '#e2e8f0',
                  lineHeight: 1.55,
                  margin: 0
                }}>
                  {lesson.exampleCode.split('\n').map((line, lineIndex) => {
                    const matchingIndex = lesson.lineByLine?.findIndex((item) => {
                      const snippet = String(item.code || '').replace(/^Line \d+: /, '').trim();
                      return snippet && (line.includes(snippet) || snippet.includes(line.trim()));
                    });
                    const lineNumber = matchingIndex >= 0 ? matchingIndex : null;
                    return (
                      <button
                        type="button"
                        key={`${lineIndex}-${line}`}
                        onClick={() => lineNumber !== null && setActiveLine(lineNumber)}
                        style={{
                          display: 'block',
                          width: '100%',
                          textAlign: 'left',
                          border: 0,
                          borderRadius: 4,
                          padding: '2px 6px',
                          marginLeft: -6,
                          background: activeLine === lineNumber && lineNumber !== null ? 'rgba(99,102,241,.28)' : 'transparent',
                          color: 'inherit',
                          fontFamily: 'inherit',
                          fontSize: 'inherit',
                          lineHeight: 'inherit',
                          cursor: lineNumber !== null ? 'pointer' : 'default',
                          whiteSpace: 'pre'
                        }}
                      >
                        {line || ' '}
                      </button>
                    );
                  })}
                </pre>

                {lesson.exampleOutput && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                      Output
                    </div>
                    <pre style={{
                      background: '#050810',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-sm)',
                      padding: 10,
                      overflowX: 'auto',
                      fontSize: '0.82rem',
                      fontFamily: 'JetBrains Mono, monospace',
                      color: '#34d399',
                      lineHeight: 1.5,
                      margin: 0,
                      whiteSpace: 'pre-wrap'
                    }}>
                      {lesson.exampleOutput}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {lesson.lineByLine && lesson.lineByLine.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>Line-by-Line Explanation</h3>
                <div className="line-breakdown">
                  {lesson.lineByLine.map((item, idx) => (
                    <button
                      type="button"
                      key={idx}
                      className="line-item"
                      onClick={() => setActiveLine(idx)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        border: activeLine === idx ? '1px solid var(--accent-indigo)' : '1px solid transparent',
                        background: activeLine === idx ? 'rgba(99,102,241,.10)' : 'transparent',
                        color: 'inherit',
                        cursor: 'pointer',
                        borderRadius: 'var(--radius-sm)',
                        padding: 8
                      }}
                    >
                      <div className="line-code">
                        Line {idx + 1}: {item.code}
                      </div>
                      <div className="line-explain">{item.explanation}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Quiz */}
          <QuizWidget
            key={lesson.id}
            quiz={lesson.quiz}
            editorCode={code}
            alreadyCompleted={isCompleted || quizPassed}
            onPass={handleQuizPass}
          />

          {/* Step 3: Mandatory Own Code Submission + Real Output */}
          <div className="card" style={{ marginTop: 16, borderColor: ownCodeSubmitted ? 'var(--accent-green)' : 'var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h3 style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Code2 size={18} color="#06b6d4" /> Your Own Code Practice
              </h3>
              {ownCodeSubmitted && (
                <span className="badge badge-green">
                  <CheckCircle2 size={12} /> Submitted
                </span>
              )}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: 12 }}>
              Create your own <strong>{lang.name}</strong> code using what you learned in <strong>{lesson.title}</strong>, run it to check the output, and submit it to unlock the next lesson.
            </p>

            <form onSubmit={handleSubmitOwnCode} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <textarea
                value={ownCode}
                onChange={(e) => setOwnCode(e.target.value)}
                placeholder={`Write or paste your own ${lang.name} code for "${lesson.title}" here...`}
                spellCheck={false}
                style={{
                  width: '100%',
                  minHeight: 130,
                  background: '#080c14',
                  color: '#e2e8f0',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: 12,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.84rem',
                  lineHeight: 1.5,
                  resize: 'vertical'
                }}
              />

              <OutputBox output={ownOutput} label="Your Code Output" />

              {ownCodeError && (
                <div style={{ color: '#f87171', fontSize: '0.84rem' }}>{ownCodeError}</div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {quizPassed ? 'Quiz: Passed' : 'Quiz: Pending'} • {ownCodeSubmitted ? 'Own Code: Done' : 'Own Code: Required'}
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleRunOwnCode}
                    disabled={runningOwnCode}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  >
                    <Play size={13} /> {runningOwnCode ? 'Running...' : 'Run Code'}
                  </button>
                  <button type="submit" disabled={runningOwnCode} className="btn btn-primary btn-sm">
                    {ownCodeSubmitted ? 'Update My Code' : 'Submit My Code'}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Locked / Unlocked Next Lesson Button */}
          {nextLesson && (
            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
              {canGoNext ? (
                <Link to={`/courses/${lang.slug}/${nextLesson.id}`} className="btn btn-primary btn-sm">
                  Next: {nextLesson.title} <ArrowRight size={15} />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="btn btn-secondary btn-sm"
                  style={{ opacity: 0.6, cursor: 'not-allowed', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  <Lock size={14} /> Complete Quiz & Own Code to Unlock Next
                </button>
              )}
            </div>
          )}
        </div>

        <div className={mobileTab !== 'code' ? 'hide-mobile-panel' : ''}>
          <CodePlayground
            languageSlug={lang.slug}
            code={code}
            onChange={handleCodeChange}
            starterCode={lesson.starterCode}
          />
        </div>
      </div>
    </main>
  );
}
