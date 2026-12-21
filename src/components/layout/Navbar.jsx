import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Code2, Menu, X, Flame, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, xp = 0, streak = 0, logout, signOut } = useAuth() || {};
  const navigate = useNavigate();

  const handleLogout = async () => {
    const fn = logout || signOut;
    if (fn) {
      await fn();
    }
    setOpen(false);
    navigate('/');
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      height: 'var(--nav-height)',
      background: 'rgba(11, 15, 25, 0.88)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)'
    }}>
      <div className="container" style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: '1.12rem' }}>
          <span style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'var(--gradient-brand)',
            display: 'grid', placeItems: 'center'
          }}>
            <Code2 size={20} color="#fff" />
          </span>
          CodeCraft
        </Link>

        <nav className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: 18, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
          <Link to="/courses">Courses</Link>
          <Link to="/challenges">Challenges</Link>
          <Link to="/playground">Playground</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          <Link to="/dashboard">Dashboard</Link>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="badge badge-amber"><Flame size={13} /> {streak}d</span>
              <span className="badge">{xp} XP</span>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                <LogOut size={14} /> Out
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">Log In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Start Free</Link>
            </>
          )}
        </nav>

        <button
          className="mobile-only"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="mobile-only" style={{
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border)',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14
        }}>
          <Link to="/courses" onClick={() => setOpen(false)}>Courses</Link>
          <Link to="/challenges" onClick={() => setOpen(false)}>Challenges</Link>
          <Link to="/playground" onClick={() => setOpen(false)}>Playground</Link>
          <Link to="/leaderboard" onClick={() => setOpen(false)}>Leaderboard</Link>
          <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
          {user ? (
            <>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="badge badge-amber"><Flame size={13} /> {streak}d streak</span>
                <span className="badge">{xp} XP</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary">Log Out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="btn btn-secondary">Log In</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="btn btn-primary">Start Free</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
