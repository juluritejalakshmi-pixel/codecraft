export default function OutputConsole({ mode, previewDoc, stdout, stderr, running }) {
  if (running) {
    return (
      <div style={{ padding: 14, background: '#080c14', color: 'var(--accent-cyan)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem', minHeight: 110 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-cyan)', animation: 'pulse 1s infinite' }} />
          Compiling...
        </span>
      </div>
    );
  }

  if (mode === 'iframe') {
    return (
      <iframe
        title="Live Preview"
        sandbox="allow-scripts"
        srcDoc={previewDoc}
        style={{
          width: '100%',
          height: 190,
          border: 'none',
          background: '#fff'
        }}
      />
    );
  }

  return (
    <div style={{
      padding: 14,
      background: '#080c14',
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: '0.88rem',
      minHeight: 110,
      whiteSpace: 'pre-wrap',
      overflowX: 'auto'
    }}>
      {stdout && <div style={{ color: '#6ee7b7' }}>{stdout}</div>}
      {stderr && <div style={{ color: '#f87171', marginTop: stdout ? 8 : 0 }}>{stderr}</div>}
      {!stdout && !stderr && <div style={{ color: 'var(--text-muted)' }}>Tap "Run Code" to see output here.</div>}
    </div>
  );
}
