import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { LANGUAGES } from '../data/languages';
import { COURSE_LESSONS } from '../data/courses';
import { useAuth } from '../context/AuthContext';

export default function Courses() {
  const { completedLessons } = useAuth();

  return (
    <main className="container" style={{ padding: '36px 18px' }}>
      <h1 style={{ fontSize: '1.9rem', marginBottom: 6 }}>All Courses</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
        Choose a language track and learn interactively right from your browser.
      </p>

      <div className="grid-courses">
        {LANGUAGES.map((lang) => {
          const lessons = COURSE_LESSONS[lang.slug] || [];
          const done = lessons.filter((l) => completedLessons.includes(l.id)).length;
          const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;

          return (
            <Link
              key={lang.slug}
              to={`/courses/${lang.slug}`}
              className="card"
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '1.15rem' }}>
                  <span style={{ width: 12, height: 12, borderRadius: '50%', background: lang.color }} />
                  {lang.name}
                </span>
                <span className="badge">{lang.level}</span>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                {lang.description}
              </p>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {pct === 100 && <CheckCircle2 size={14} color="#10b981" />}
                    {done}/{lessons.length} lessons
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.88rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                {done > 0 ? 'Continue Track' : 'Start Track'} <ArrowRight size={15} />
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
