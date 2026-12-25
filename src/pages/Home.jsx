import { Link } from 'react-router-dom';
import { ArrowRight, Play, Trophy, Zap } from 'lucide-react';
import { LANGUAGES } from '../data/languages';
import { COURSE_LESSONS } from '../data/courses';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user, lastLesson } = useAuth() || {};
  const resumeLesson = lastLesson?.language && lastLesson?.lessonId
    ? (COURSE_LESSONS[lastLesson.language] || []).find((item) => item.id === lastLesson.lessonId)
    : null;
  return (
    <main>
      <section className="container" style={{ padding: '56px 18px 48px' }}>
        {user && resumeLesson && (
          <Link
            to={`/courses/${lastLesson.language}/${lastLesson.lessonId}`}
            className="card"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              marginBottom: 20,
              borderColor: 'var(--accent-indigo)',
              background: 'rgba(99, 102, 241, 0.08)'
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 3 }}>Jump Back In</div>
              <strong>{resumeLesson.title}</strong>
            </div>
            <span className="btn btn-primary btn-sm">Continue Lesson <ArrowRight size={14} /></span>
          </Link>
        )}
        <div className="hero-grid">
          <div>
            <span className="badge" style={{ marginBottom: 16 }}>
              <Zap size={13} /> Built for Mobile & Desktop Learners
            </span>
            <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.3rem)', lineHeight: 1.12, marginBottom: 16 }}>
              Learn to Code by <span className="gradient-text">Actually Coding</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', marginBottom: 24, maxWidth: 540 }}>
              Master Python, C, C++, Java, HTML, CSS, and JavaScript with interactive Monaco Editor lessons, real code execution, instant quizzes, and daily XP streaks.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/register" className="btn btn-primary">
                Start Learning <ArrowRight size={17} />
              </Link>
              <Link to="/courses" className="btn btn-secondary">
                <Play size={16} /> Explore Courses
              </Link>
            </div>
          </div>

          <div className="card" style={{ boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              <span>main.py</span>
              <span style={{ color: 'var(--accent-green)' }}>● Ready</span>
            </div>
            <pre style={{
              background: '#080c14',
              padding: 16,
              borderRadius: 'var(--radius-sm)',
              overflowX: 'auto',
              fontSize: '0.88rem',
              fontFamily: 'JetBrains Mono, monospace',
              color: '#e2e8f0'
            }}>
{`def greet(name):
    return f"Welcome, {name}!"

print(greet("Developer"))`}
            </pre>
            <div style={{
              marginTop: 12,
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(16, 185, 129, 0.12)',
              color: '#6ee7b7',
              fontSize: '0.86rem',
              fontFamily: 'JetBrains Mono, monospace'
            }}>
              &gt; Welcome, Developer!
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: '1.5rem' }}>7 Programming Tracks</h2>
          <Trophy size={22} color="var(--accent-amber)" />
        </div>
        <div className="grid-courses">
          {LANGUAGES.map((lang) => {
            const count = (COURSE_LESSONS[lang.slug] || []).length;
            return (
              <Link key={lang.slug} to={`/courses/${lang.slug}`} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ width: 12, height: 12, borderRadius: '50%', background: lang.color }} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {lang.level} • {count} lessons
                  </span>
                </div>
                <h3 style={{ fontSize: '1.18rem' }}>{lang.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{lang.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
