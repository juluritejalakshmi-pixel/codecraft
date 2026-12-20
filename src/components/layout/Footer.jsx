export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '28px 0',
      marginTop: 56,
      color: 'var(--text-muted)',
      fontSize: '0.88rem'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <span>© {new Date().getFullYear()} CodeCraft Learning Platform</span>
        <span>Built for Mobile & Desktop Coders</span>
      </div>
    </footer>
  );
}
