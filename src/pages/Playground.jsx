import { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { Play, Save, Trash2, Code2 } from 'lucide-react';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

const STARTER_HTML = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: sans-serif;
      background: #0f172a;
      color: #f8fafc;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 90vh;
      margin: 0;
    }
    button {
      background: #06b6d4;
      color: #0f172a;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: bold;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <h2 id="title">Hello from CodeCraft!</h2>
  <button onclick="changeText()">Click Me</button>

  <script>
    function changeText() {
      document.getElementById('title').innerText = 'You built this!';
    }
  </script>
</body>
</html>`;

export default function Playground() {
  const { user } = useAuth() || {};
  const [title, setTitle] = useState('My First Project');
  const [code, setCode] = useState(STARTER_HTML);
  const [previewCode, setPreviewCode] = useState(STARTER_HTML);
  const [savedProjects, setSavedProjects] = useState([]);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  const loadProjects = async () => {
    if (!user?.uid || !db) return;
    try {
      const q = query(
        collection(db, 'users', user.uid, 'projects'),
        orderBy('createdAt', 'desc')
      );
      const snap = await getDocs(q);
      setSavedProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error('Could not load projects:', err);
    }
  };

  useEffect(() => {
    loadProjects();
  }, [user?.uid]);

  const handleRun = () => {
    setPreviewCode(code);
    setStatus('Preview updated!');
    setTimeout(() => setStatus(''), 2000);
  };

  const handleSave = async () => {
    if (!user?.uid) {
      setStatus('Please log in to save projects.');
      return;
    }
    if (!title.trim() || !code.trim()) {
      setStatus('Add a project name and code first.');
      return;
    }
    setSaving(true);
    try {
      await addDoc(collection(db, 'users', user.uid, 'projects'), {
        title: title.trim(),
        code,
        createdAt: serverTimestamp(),
      });
      setStatus('Project saved to your account!');
      await loadProjects();
    } catch (err) {
      setStatus(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!user?.uid) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'projects', id));
      setSavedProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <main className="container" style={{ padding: '28px 18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: '1.7rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Code2 size={24} color="#06b6d4" /> Code Playground
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Write your own HTML, CSS, and JavaScript, run it live, and save it to your account.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm" onClick={handleRun}>
            <Play size={15} /> Run
          </button>
          <button className="btn btn-secondary btn-sm" onClick={handleSave} disabled={saving}>
            <Save size={15} /> {saving ? 'Saving...' : 'Save Project'}
          </button>
        </div>
      </div>

      <input
        className="input"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Project name..."
        style={{ marginBottom: 12, maxWidth: 340 }}
      />

      {status && (
        <div style={{ color: 'var(--accent-cyan)', fontSize: '0.88rem', marginBottom: 10 }}>
          {status}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16, marginBottom: 28 }}>
        <div className="card" style={{ padding: 12 }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6 }}>Your Code (HTML / CSS / JS)</div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            style={{
              width: '100%',
              minHeight: 340,
              background: '#0b1120',
              color: '#e2e8f0',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: 12,
              fontFamily: 'monospace',
              fontSize: '0.85rem',
              lineHeight: 1.5,
              resize: 'vertical',
            }}
          />
        </div>

        <div className="card" style={{ padding: 12 }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6 }}>Live Output</div>
          <iframe
            title="Live Preview"
            srcDoc={previewCode}
            sandbox="allow-scripts"
            style={{
              width: '100%',
              minHeight: 340,
              border: '1px solid var(--border)',
              borderRadius: 8,
              background: '#0f172a',
            }}
          />
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: 12 }}>My Saved Projects</h2>
      <div className="card">
        {!user ? (
          <p style={{ color: 'var(--text-secondary)' }}>Log in to save and reopen your projects anytime.</p>
        ) : savedProjects.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No saved projects yet. Write some code and tap Save Project!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {savedProjects.map((proj) => (
              <div
                key={proj.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--border)',
                  paddingBottom: 8,
                  gap: 10,
                }}
              >
                <span style={{ fontWeight: 600 }}>{proj.title}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setTitle(proj.title);
                      setCode(proj.code);
                      setPreviewCode(proj.code);
                    }}
                  >
                    Open
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleDelete(proj.id)}
                    style={{ color: '#f87171' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
