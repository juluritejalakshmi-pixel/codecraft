import { useEffect, useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw } from 'lucide-react';
import MobileEditorBar from './MobileEditorBar';
import OutputConsole from './OutputConsole';
import { buildWebPreviewDoc, executeCodeRemote, isWebLanguage } from '../../lib/codeRunner';
import { getLanguageBySlug } from '../../data/languages';

export default function CodePlayground({
  languageSlug,
  code,
  onChange,
  starterCode,
  onRunComplete
}) {
  const editorRef = useRef(null);
  const lang = getLanguageBySlug(languageSlug);
  const webMode = isWebLanguage(languageSlug);

  const [running, setRunning] = useState(false);
  const [stdout, setStdout] = useState('');
  const [stderr, setStderr] = useState('');
  const [previewDoc, setPreviewDoc] = useState('');
  const [retryAvailable, setRetryAvailable] = useState(false);

  const handleMount = (editor) => {
    editorRef.current = editor;
  };

  const handleInsert = (symbol) => {
    const editor = editorRef.current;
    if (!editor) {
      onChange((code || '') + symbol);
      return;
    }
    const selection = editor.getSelection();
    editor.executeEdits('mobile-bar', [{
      range: selection,
      text: symbol,
      forceMoveMarkers: true
    }]);
    editor.focus();
  };

  const handleRun = async () => {
    setRunning(true);
    setStdout('');
    setStderr('');
    setRetryAvailable(false);

    if (webMode) {
      const doc = buildWebPreviewDoc(languageSlug, code);
      setPreviewDoc(doc);
      if (languageSlug === 'javascript') {
        const handler = (ev) => {
          if (ev.data?.type === 'codecraft-log') {
            if (ev.data.isError) {
              setStderr((p) => (p ? p + '\n' : '') + ev.data.text);
            } else {
              setStdout((p) => {
                const next = (p ? p + '\n' : '') + ev.data.text;
                if (onRunComplete) onRunComplete({ stdout: next, stderr: '' });
                return next;
              });
            }
          }
        };
        window.addEventListener('message', handler, { once: true });
        setTimeout(() => window.removeEventListener('message', handler), 1500);
      }
      setRunning(false);
      return;
    }

    const result = await executeCodeRemote(languageSlug, code);
    setStdout(result.stdout);
    setStderr(result.stderr);
    setRetryAvailable(!result.ok && (!!result.stderr));
    setRunning(false);
    if (onRunComplete) onRunComplete(result);
  };

  useEffect(() => {
    if (!webMode) return;
    const timer = setTimeout(() => {
      setPreviewDoc(buildWebPreviewDoc(languageSlug, code));
    }, 180);
    return () => clearTimeout(timer);
  }, [code, languageSlug, webMode]);

  return (
    <div style={{
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      background: 'var(--bg-card)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 14px',
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)'
      }}>
        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {lang.name} Editor
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={() => { onChange(starterCode); setStdout(''); setStderr(''); setPreviewDoc(''); }}
            className="btn btn-secondary btn-sm"
          >
            <RotateCcw size={14} /> Reset
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="btn btn-primary btn-sm"
          >
            <Play size={14} /> {running ? 'Compiling...' : 'Run Code'}
          </button>
          {retryAvailable && (
            <button type="button" onClick={handleRun} className="btn btn-secondary btn-sm">
              Retry
            </button>
          )}
        </div>
      </div>

      <Editor
        height="280px"
        language={lang.monaco}
        theme="vs-dark"
        value={code}
        onChange={(val) => onChange(val ?? '')}
        onMount={handleMount}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          wordWrap: 'on',
          automaticLayout: true,
          scrollBeyondLastLine: false,
          padding: { top: 12, bottom: 12 }
        }}
      />

      <MobileEditorBar onInsert={handleInsert} />

      <div style={{ padding: '6px 14px', background: 'var(--bg-secondary)', fontSize: '0.78rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>
        {webMode ? 'Live Preview' : 'Console Output'}
      </div>
      <OutputConsole
        mode={webMode ? 'iframe' : 'console'}
        previewDoc={previewDoc}
        stdout={stdout}
        stderr={stderr}
        running={running}
      />
    </div>
  );
}
