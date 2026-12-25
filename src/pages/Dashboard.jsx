import { Link } from 'react-router-dom';
import { Award, Flame, Layers, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ACHIEVEMENTS } from '../data/achievements';
import { COURSE_LESSONS } from '../data/courses';

export default function Dashboard() {
  const {
    user,
    xp = 0,
    level = 1,
    streak = 0,
    completedLessons = [],
    unlockedAchievements = [],
    history = [],
    lastLesson,
  } = useAuth() || {};

  const safeLessons = Array.isArray(completedLessons) ? completedLessons : [];
  const safeAchievements = Array.isArray(unlockedAchievements) ? unlockedAchievements : [];
  const safeHistory = Array.isArray(history) ? history : [];

  const totalLessons = Object.values(COURSE_LESSONS).reduce((acc, arr) => acc + arr.length, 0);
  const xpInLevel = xp % 200;
  const displayName = user?.username || user?.displayName || user?.email?.split('@')[0] || 'Coder';

  return (
    <main className="container" style={{ padding: '32px 18px' }}>
      <h1 style={{ fontSize: '1.85rem', marginBottom: 4 }}>
        Welcome, <span className="gradient-text">{displayName}</span>
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
        Track your progress, streaks, and unlocked achievements.
      </p>
      {lastLesson?.language && lastLesson?.lessonId && (
        <Link
          to={`/courses/${lastLesson.language}/${lastLesson.lessonId}`}
          className="card"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, borderColor: 'var(--accent-indigo)' }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Jump Back In</div>
            <strong>{(COURSE_LESSONS[lastLesson.language] || []).find((item) => item.id === lastLesson.lessonId)?.title || 'Continue learning'}</strong>
          </div>
          <span className="btn btn-primary btn-sm">Continue</span>
        </Link>
      )}

      <div className="grid-stats" style={{ marginBottom: 24 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.84rem' }}>
            <Zap size={16} color="#06b6d4" /> Total XP
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, marginTop: 4 }}>{xp}</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.84rem' }}>
            <Layers size={16} color="#6366f1" /> Level
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, marginTop: 4 }}>{level}</div>
          <div className="progress-track" style={{ marginTop: 8 }}>
            <div className="progress-fill" style={{ width: `${(xpInLevel / 200) * 100}%` }} />
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.84rem' }}>
            <Flame size={16} color="#f59e0b" /> Streak
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, marginTop: 4 }}>{streak} days</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.84rem' }}>
            <Award size={16} color="#10b981" /> Lessons
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, marginTop: 4 }}>
            {safeLessons.length}/{totalLessons}
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.3rem', marginBottom: 14 }}>Achievements</h2>
      <div className="grid-courses" style={{ marginBottom: 28 }}>
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = safeAchievements.includes(ach.id);
          return (
            <div
              key={ach.id}
              className="card"
              style={{ opacity: unlocked ? 1 : 0.5, borderColor: unlocked ? 'var(--accent-green)' : 'var(--border)' }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: 6 }}>{ach.icon}</div>
              <div style={{ fontWeight: 700 }}>{ach.title}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{ach.description}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ fontSize: '1.3rem' }}>Recent Activity</h2>
        <Link to="/courses" className="btn btn-primary btn-sm">Continue Learning</Link>
      </div>
      <div className="card">
        {safeHistory.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>Complete a lesson quiz or challenge to see your history here.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {safeHistory.slice(0, 8).map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.9rem',
                  borderBottom: '1px solid var(--border)',
                  paddingBottom: 8,
                }}
              >
                <span>{item.type === 'lesson' ? 'Lesson' : 'Challenge'}: <strong>{item.id}</strong></span>
                <span className="badge badge-amber">+{item.xp} XP</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
