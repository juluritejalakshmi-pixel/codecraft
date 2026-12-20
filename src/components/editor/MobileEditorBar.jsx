const SYMBOLS = ['{', '}', '(', ')', '[', ']', ';', '=', '"', "'", '<', '>', '  '];

export default function MobileEditorBar({ onInsert }) {
  return (
    <div style={{
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
      padding: '8px 10px',
      background: '#0d1322',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      WebkitOverflowScrolling: 'touch'
    }}>
      {SYMBOLS.map((sym, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onInsert(sym)}
          style={{
            minWidth: sym === '  ' ? 48 : 34,
            height: 32,
            borderRadius: 6,
            border: '1px solid var(--border)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.88rem',
            flexShrink: 0,
            cursor: 'pointer'
          }}
        >
          {sym === '  ' ? 'TAB' : sym}
        </button>
      ))}
    </div>
  );
}
