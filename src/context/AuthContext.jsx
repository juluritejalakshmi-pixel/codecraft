import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ACHIEVEMENTS } from '../data/achievements';

const AuthContext = createContext(null);
const LOCAL_KEY = 'codecraft_local_state_v1';

const defaultLocalState = {
  user: null,
  xp: 0,
  streak: 1,
  lastActive: new Date().toISOString().slice(0, 10),
  completedLessons: [],
  completedChallenges: [],
  unlockedAchievements: [],
  history: []
};

const calcLevel = (xp) => Math.floor(xp / 200) + 1;

export function AuthProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_KEY);
      return saved ? { ...defaultLocalState, ...JSON.parse(saved) } : defaultLocalState;
    } catch {
      return defaultLocalState;
    }
  });
  const [loading, setLoading] = useState(isSupabaseConfigured);

  const saveLocal = (next) => {
    setState(next);
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
    } catch {}
  };

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user) {
        loadSupabaseUser(data.session.user);
      } else {
        setLoading(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        loadSupabaseUser(session.user);
      } else {
        setState((prev) => ({ ...prev, user: null }));
        setLoading(false);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const loadSupabaseUser = async (supaUser) => {
    try {
      const [{ data: profile }, { data: lessons }, { data: challenges }, { data: achs }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', supaUser.id).single(),
        supabase.from('user_progress').select('lesson_id, course_slug, xp_earned, completed_at').eq('user_id', supaUser.id),
        supabase.from('user_challenges').select('challenge_id, xp_earned, completed_at').eq('user_id', supaUser.id),
        supabase.from('user_achievements').select('achievement_id').eq('user_id', supaUser.id)
      ]);

      setState({
        user: {
          id: supaUser.id,
          email: supaUser.email,
          username: profile?.username || supaUser.email.split('@')[0]
        },
        xp: profile?.xp || 0,
        streak: profile?.current_streak || 1,
        lastActive: profile?.last_active_date || new Date().toISOString().slice(0, 10),
        completedLessons: (lessons || []).map((l) => l.lesson_id),
        completedChallenges: (challenges || []).map((c) => c.challenge_id),
        unlockedAchievements: (achs || []).map((a) => a.achievement_id),
        history: [
          ...(lessons || []).map((l) => ({ type: 'lesson', id: l.lesson_id, xp: l.xp_earned, date: l.completed_at })),
          ...(challenges || []).map((c) => ({ type: 'challenge', id: c.challenge_id, xp: c.xp_earned, date: c.completed_at }))
        ].sort((a, b) => new Date(b.date) - new Date(a.date))
      });
    } catch {
      setState((prev) => ({
        ...prev,
        user: { id: supaUser.id, email: supaUser.email, username: supaUser.email.split('@')[0] }
      }));
    } finally {
      setLoading(false);
    }
  };

  const register = async (username, email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username } }
      });
      if (error) return { error: error.message };
      return { ok: true };
    }
    const next = {
      ...state,
      user: { id: 'local-' + Date.now(), email, username: username || email.split('@')[0] }
    };
    saveLocal(next);
    return { ok: true };
  };

  const login = async (email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      return { ok: true };
    }
    const next = {
      ...state,
      user: { id: 'local-user', email, username: state.user?.username || email.split('@')[0] }
    };
    saveLocal(next);
    return { ok: true };
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    saveLocal({ ...state, user: null });
  };

  const checkAchievements = async (nextState) => {
    const newUnlocked = [];
    for (const ach of ACHIEVEMENTS) {
      if (!nextState.unlockedAchievements.includes(ach.id) && ach.check(nextState)) {
        newUnlocked.push(ach.id);
      }
    }
    if (newUnlocked.length === 0) return nextState;

    const merged = {
      ...nextState,
      unlockedAchievements: [...nextState.unlockedAchievements, ...newUnlocked]
    };

    if (isSupabaseConfigured && supabase && state.user) {
      await supabase.from('user_achievements').upsert(
        newUnlocked.map((id) => ({ user_id: state.user.id, achievement_id: id }))
      );
    }
    return merged;
  };

  const completeLesson = async (lessonId, courseSlug, xpReward, submittedCode) => {
    if (state.completedLessons.includes(lessonId)) return;
    const newXp = state.xp + xpReward;
    const nowIso = new Date().toISOString();
    let next = {
      ...state,
      xp: newXp,
      completedLessons: [...state.completedLessons, lessonId],
      history: [{ type: 'lesson', id: lessonId, xp: xpReward, date: nowIso }, ...state.history]
    };

    if (isSupabaseConfigured && supabase && state.user) {
      await supabase.from('user_progress').upsert({
        user_id: state.user.id,
        lesson_id: lessonId,
        course_slug: courseSlug,
        submitted_code: submittedCode,
        quiz_passed: true,
        xp_earned: xpReward
      });
      await supabase.from('profiles').update({
        xp: newXp,
        level: calcLevel(newXp),
        last_active_date: nowIso.slice(0, 10)
      }).eq('id', state.user.id);
    }

    next = await checkAchievements(next);
    saveLocal(next);
  };

  const completeChallenge = async (challengeId, xpReward, submittedCode) => {
    if (state.completedChallenges.includes(challengeId)) return;
    const newXp = state.xp + xpReward;
    const nowIso = new Date().toISOString();
    let next = {
      ...state,
      xp: newXp,
      completedChallenges: [...state.completedChallenges, challengeId],
      history: [{ type: 'challenge', id: challengeId, xp: xpReward, date: nowIso }, ...state.history]
    };

    if (isSupabaseConfigured && supabase && state.user) {
      await supabase.from('user_challenges').upsert({
        user_id: state.user.id,
        challenge_id: challengeId,
        submitted_code: submittedCode,
        xp_earned: xpReward
      });
      await supabase.from('profiles').update({
        xp: newXp,
        level: calcLevel(newXp),
        last_active_date: nowIso.slice(0, 10)
      }).eq('id', state.user.id);
    }

    next = await checkAchievements(next);
    saveLocal(next);
  };

  return (
    <AuthContext.Provider value={{
      ...state,
      level: calcLevel(state.xp),
      loading,
      isSupabaseConfigured,
      register,
      login,
      logout,
      completeLesson,
      completeChallenge
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
