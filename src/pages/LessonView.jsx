import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import { getLanguageBySlug } from '../data/languages';
import { COURSE_LESSONS } from '../data/courses';
import { useAuth } from '../context/AuthContext';
import CodePlayground from '../components/editor/CodePlayground';
import QuizWidget from '../components/learning/QuizWidget';

export default function LessonView() {
  const { slug, lessonId } = useParams();
  const lang = getLanguageBySlug(slug);
  const lessons = COURSE_LESSONS[lang.slug] || [];
  const currentIndex = Math.max(0, lessons.findIndex((l) => l.id === lessonId));
  const lesson = lessons[currentIndex] || lessons[0];
  const nextLesson = lessons[currentIndex + 1];

  const { completedLessons, completeLesson } = useAuth();
  const [code, setCode] = useState(lesson?.starterCode || '');
  const [mobileTab, setMobileTab] = useState('learn');

  useEffect(() => {
    setCode(lesson?.starterCode || '');
    setMobileTab('learn');
  }, [lesson?.id]);

  if (!lesson) {
    return (
      <main className="container" style={{ padding: '48px 18px' }}>
        <p>Lesson not found.</p>
        <Link to="/courses" className="btn btn-secondary" style={{ marginTop: 12 }}>Back to Courses</Link>
      </main>
    );
  }

  const isCompleted = completedLessons.includes(lesson.id);

  const handlePass = (submittedCode) => {
    completeLesson(lesson.id, lang.slug, lesson.xp, submittedCode || code);
  };
  

  return (
    <main className="container" style={{ padding: '24px 18px 48px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <Link to={`/courses/${lang.slug}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> {lang.name} Lessons
        </Link>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-amber"><Zap size={12} /> {lesson.xp} XP</span>
          {isCompleted && <span className="badge badge-green"><CheckCircle2 size={12} /> Completed</span>}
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
          <div className="card">
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 4 }}>{lesson.chapter}</div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: 12 }}>{lesson.title}</h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{lesson.content}</p>
          </div>

          <QuizWidget
            key={lesson.id}
            quiz={lesson.quiz}
            alreadyCompleted={isCompleted}
            onPass={handlePass}
          />

          {nextLesson && (
            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
              <Link to={`/courses/${lang.slug}/${nextLesson.id}`} className="btn btn-primary btn-sm">
                Next: {nextLesson.title} <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>

        <div className={mobileTab !== 'code' ? 'hide-mobile-panel' : ''}>
          <CodePlayground
            languageSlug={lang.slug}
            code={code}
            onChange={setCode}
            starterCode={lesson.starterCode}
          />
        </div>
      </div>
    </main>
  );
}
