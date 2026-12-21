import { useEffect, useState } from 'react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { Trophy, Flame } from 'lucide-react';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

export default function Leaderboard() {
  const { user } = useAuth() || {};
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const q = query(collection(db, 'users'), orderBy('xp', 'desc'), limit(20));
        const snap = await getDocs(q);
        setLeaders(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error('Leaderboard error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaders();
  }, []);

  return (
    <main className="container" style={{ maxWidth: 680, padding: '32px 18px' }}>
      <h1 style={{ fontSize: '1.75rem', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <Trophy size={26} color="#f59e0b" /> Leaderboard
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
        Top coders ranked by total XP earned from lessons, own-code builds, and challenges.
      </p>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading rankings...</p>
        ) : leaders.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No learners ranked yet. Be the first to earn XP!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {leaders.map((entry, idx) => {
              const isMe = user?.uid === entry.id;
              const name = entry.username || entry.displayName || entry.email?.split('@')[0] || 'Coder';
              return (
                <div
                  key={entry.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: isMe ? 'rgba(6, 182, 212, 0.12)' : 'transparent',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontWeight: 800, width: 24, color: idx < 3 ? '#f59e0b' : 'var(--text-muted)' }}>
                      #{idx + 1}
                    </span>
                    <span style={{ fontWeight: isMe ? 700 : 500 }}>
                      {name} {isMe ? '(You)' : ''}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.84rem', color: '#f59e0b' }}>
                      <Flame size={14} /> {entry.streak || 0}
                    </span>
                    <span className="badge badge-amber">{entry.xp || 0} XP</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
