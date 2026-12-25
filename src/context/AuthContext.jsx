import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut
} from 'firebase/auth';
import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(1);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [lastLesson, setLastLesson] = useState(null);
  const [draftCode, setDraftCode] = useState('');
  const positionTimerRef = useRef(null);

  const loadUserData = async (currentUser) => {
    if (!currentUser || !db) {
      try {
        setCompletedLessons(JSON.parse(localStorage.getItem('codecraft_completed') || '[]'));
        setXp(Number(localStorage.getItem('codecraft_xp') || 0));
        setLastLesson(JSON.parse(localStorage.getItem('codecraft_last_lesson') || 'null'));
        setDraftCode(localStorage.getItem('codecraft_draft') || '');
      } catch {
        setCompletedLessons([]);
      }
      return;
    }

    const profileRef = doc(db, 'users', currentUser.uid);
    const snap = await getDoc(profileRef);

    if (snap.exists()) {
      const data = snap.data();
      setXp(data.xp || 0);
      setStreak(data.streak || 1);
      setLastLesson(data.lastLesson || null);
      setDraftCode(data.draftCode || '');
    } else {
      await setDoc(profileRef, {
        email: currentUser.email,
        xp: 0,
        streak: 1,
        lastActive: new Date().toISOString().slice(0, 10)
      });
    }

    const progressSnap = await getDocs(
      collection(db, 'users', currentUser.uid, 'progress')
    );
    setCompletedLessons(progressSnap.docs.map((d) => d.id));

    try {
      const queue = JSON.parse(localStorage.getItem('codecraft_progress_queue') || '[]');
      if (queue.length > 0) {
        for (const item of queue) {
          if (item.type === 'lesson') {
            await setDoc(
              doc(db, 'users', currentUser.uid, 'progress', item.lessonId),
              {
                language: item.language,
                submittedCode: item.submittedCode,
                xpEarned: item.earnedXp,
                completedAt: new Date().toISOString()
              },
              { merge: true }
            );
          } else if (item.type === 'position') {
            await setDoc(
              doc(db, 'users', currentUser.uid),
              {
                lastLesson: { language: item.language, lessonId: item.lessonId, updatedAt: new Date().toISOString() },
                draftCode: item.code
              },
              { merge: true }
            );
          }
        }
        localStorage.removeItem('codecraft_progress_queue');
      }
    } catch {
      // Keep queued progress in localStorage for the next successful Firebase load.
    }
  };

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      loadUserData(u)
        .catch(() => {
          try {
            setCompletedLessons(JSON.parse(localStorage.getItem('codecraft_completed') || '[]'));
            setXp(Number(localStorage.getItem('codecraft_xp') || 0));
            setLastLesson(JSON.parse(localStorage.getItem('codecraft_last_lesson') || 'null'));
            setDraftCode(localStorage.getItem('codecraft_draft') || '');
          } catch {}
        })
        .finally(() => setLoading(false));
    });

    return () => unsub();
  }, []);

  const signUp = async (email, password) => {
    if (!auth) return { error: { message: 'Firebase not configured.' } };
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      return { data: cred, error: null };
    } catch (err) {
      return { data: null, error: { message: err.message } };
    }
  };

  const signIn = async (email, password) => {
    if (!auth) return { error: { message: 'Firebase not configured.' } };
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      return { data: cred, error: null };
    } catch (err) {
      return { data: null, error: { message: err.message } };
    }
  };

  const signOut = async () => {
    if (!auth) return;
    await firebaseSignOut(auth);
    setUser(null);
    setXp(0);
    setStreak(1);
    setCompletedLessons([]);
    setLastLesson(null);
    setDraftCode('');
  };

  const saveLessonPosition = async (language, lessonId, code = '') => {
    const position = { language, lessonId, updatedAt: new Date().toISOString() };
    setLastLesson(position);
    setDraftCode(code);
    try {
      localStorage.setItem('codecraft_last_lesson', JSON.stringify(position));
      localStorage.setItem('codecraft_draft', code);
    } catch {
      // Progress can remain in Firebase without local storage.
    }

    if (positionTimerRef.current) clearTimeout(positionTimerRef.current);
    positionTimerRef.current = setTimeout(async () => {
      if (user && db) {
        try {
          await setDoc(doc(db, 'users', user.uid), {
            lastLesson: position,
            draftCode: code,
            lastActive: new Date().toISOString().slice(0, 10)
          }, { merge: true });
        } catch {
          try {
            const queue = JSON.parse(localStorage.getItem('codecraft_progress_queue') || '[]');
            let existing = -1;
            for (let i = queue.length - 1; i >= 0; i -= 1) {
              if (queue[i].type === 'position') {
                existing = i;
                break;
              }
            }
            if (existing >= 0) queue[existing] = { type: 'position', language, lessonId, code };
            else queue.push({ type: 'position', language, lessonId, code });
            localStorage.setItem('codecraft_progress_queue', JSON.stringify(queue));
          } catch {}
        }
      }
    }, 700);
  };

  const completeLesson = async (lessonId, language, earnedXp, submittedCode = '') => {
    const alreadyDone = completedLessons.includes(lessonId);
    const nextCompleted = alreadyDone ? completedLessons : [...completedLessons, lessonId];
    const nextXp = alreadyDone ? xp : xp + earnedXp;

    setCompletedLessons(nextCompleted);
    setXp(nextXp);
    try {
      localStorage.setItem('codecraft_completed', JSON.stringify(nextCompleted));
      localStorage.setItem('codecraft_xp', String(nextXp));
    } catch {}

    if (!user || !db) {
      try {
        const queue = JSON.parse(localStorage.getItem('codecraft_progress_queue') || '[]');
        if (!alreadyDone) queue.push({ type: 'lesson', lessonId, language, earnedXp, submittedCode });
        localStorage.setItem('codecraft_progress_queue', JSON.stringify(queue));
      } catch {}
      return;
    }

    try {
      await setDoc(
        doc(db, 'users', user.uid, 'progress', lessonId),
        {
          language,
          submittedCode,
          xpEarned: earnedXp,
          completedAt: new Date().toISOString()
        },
        { merge: true }
      );

      if (!alreadyDone) {
        await setDoc(
          doc(db, 'users', user.uid),
          {
            email: user.email,
            xp: nextXp,
            streak,
            lastActive: new Date().toISOString().slice(0, 10)
          },
          { merge: true }
        );
      }
    } catch {
      try {
        const queue = JSON.parse(localStorage.getItem('codecraft_progress_queue') || '[]');
        if (!alreadyDone) queue.push({ type: 'lesson', lessonId, language, earnedXp, submittedCode });
        localStorage.setItem('codecraft_progress_queue', JSON.stringify(queue));
      } catch {}
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        xp,
        streak,
        completedLessons,
        signUp,
        signIn,
        signOut,
        completeLesson,
        lastLesson,
        draftCode,
        saveLessonPosition
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
