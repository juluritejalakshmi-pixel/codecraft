import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register, isSupabaseConfigured } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await register(username, email, password);
    if (res?.error) setError(res.error);
    else navigate('/dashboard');
  };

  return (
    <main className="container" style={{ maxWidth: 440, padding: '56px 18px' }}>
      <div className="card">
        <h1 style={{ fontSize: '1.55rem', marginBottom: 6 }}>Create Account</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 20 }}>
          {isSupabaseConfigured ? 'Start tracking your XP, streaks, and progress in the cloud.' : 'Start learning immediately in local mode (add Supabase later for cloud sync).'}
        </p>

        {error && <div style={{ color: '#f87171', marginBottom: 12, fontSize: '0.88rem' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input className="input" type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input className="input" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="input" type="password" placeholder="Password (min 6 chars)" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className="btn btn-primary" type="submit">Start Free</button>
        </form>

        <p style={{ marginTop: 16, fontSize: '0.88rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent-cyan)' }}>Log in</Link>
        </p>
      </div>
    </main>
  );
}
