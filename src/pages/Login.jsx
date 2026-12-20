import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isSupabaseConfigured } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login(email, password);
    if (res?.error) setError(res.error);
    else navigate('/dashboard');
  };

  return (
    <main className="container" style={{ maxWidth: 440, padding: '56px 18px' }}>
      <div className="card">
        <h1 style={{ fontSize: '1.55rem', marginBottom: 6 }}>Welcome Back</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 20 }}>
          {isSupabaseConfigured ? 'Sign in with your Supabase account.' : 'Local mode active — progress saves in your browser until Supabase keys are added.'}
        </p>

        {error && <div style={{ color: '#f87171', marginBottom: 12, fontSize: '0.88rem' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input className="input" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className="btn btn-primary" type="submit">Log In</button>
        </form>

        <p style={{ marginTop: 16, fontSize: '0.88rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
          New here? <Link to="/register" style={{ color: 'var(--accent-cyan)' }}>Create an account</Link>
        </p>
      </div>
    </main>
  );
}
