import { createContext, useContext, useEffect, useState } from 'react';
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

  const loadUserData = async (currentUser) => {
    if (!currentUser || !db) {
      setXp(0);
      setStreak(1);
      setCompletedLessons([]);
      return;
    }

    const profileRef = doc(db, 'users', currentUser.uid);
    const snap = await getDoc(profileRef);

    if (snap.exists()) {
      const data = snap.data();
      setXp(data.xp || 0);
      setStreak(data.streak || 1);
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
  };

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      loadUserData(u).finally(() => setLoading(false));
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
  };

  const completeLesson = async (lessonId, language, earnedXp, submittedCode = '') => {
    const alreadyDone = completedLessons.includes(lessonId);
    const nextCompleted = alreadyDone ? completedLessons : [...completedLessons, lessonId];
    const nextXp = alreadyDone ? xp : xp + earnedXp;

    setCompletedLessons(nextCompleted);
    setXp(nextXp);

    if (!user || !db) return;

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
        completeLesson
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
