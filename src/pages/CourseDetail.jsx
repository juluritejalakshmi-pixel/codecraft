import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Play, Zap } from 'lucide-react';
import { getLanguageBySlug } from '../data/languages';
import { COURSE_LESSONS } from '../data/courses';
import { useAuth } from '../context/AuthContext';

export default function CourseDetail() {
  const { slug } = useParams();
  const lang = getLanguageBySlug(slug);
  const lessons = COURSE_LESSONS[lang.slug] || [];
  const { completedLessons } = useAuth();

  const doneCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
  const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;

  return (
    <main className="container" style={{ padding: '32px 18px', maxWidth: 880 }}>
      <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 18 }}>
        <ArrowLeft size={16} /> Back to Courses
      </Link>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge" style={{ marginBottom: 10 }}>{lang.level}</span>
            <h1 style={{ fontSize: '1.9rem', marginBottom: 6 }}>{lang.name} Course</h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 580 }}>{lang.description}</p>
          </div>
          {lessons[0] && (
            <Link to={`/courses/${lang.slug}/${lessons[0].id}`} className="btn btn-primary">
              <Play size={16} /> {doneCount > 0 ? 'Continue' : 'Start Lesson 1'}
            </Link>
          )}
        </div>

        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            <span>Course Progress: {doneCount}/{lessons.length} completed</span>
            <span>{pct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>Lessons</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {lessons.map((lesson, idx) => {
          const isDone = completedLessons.includes(lesson.id);
          return (
            <Link
              key={lesson.id}
              to={`/courses/${lang.slug}/${lesson.id}`}
              className="card"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                borderColor: isDone ? 'var(--accent-green)' : 'var(--border)'
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 2 }}>
                  {lesson.chapter}
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                  {isDone ? <CheckCircle2 size={18} color="#10b981" /> : <span style={{ color: 'var(--text-muted)' }}>{idx + 1}.</span>}
                  {lesson.title}
                </div>
              </div>
              <span className="badge badge-amber">
                <Zap size={12} /> +{lesson.xp} XP
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
