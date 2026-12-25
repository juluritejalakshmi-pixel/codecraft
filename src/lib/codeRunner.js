const EXECUTE_ENDPOINT = '/.netlify/functions/run';

const LANGUAGE_MAP = {
  python: { language: 'python', version: '*', fileName: 'main.py' },
  c: { language: 'c', version: '*', fileName: 'main.c' },
  cpp: { language: 'c++', version: '*', fileName: 'main.cpp' },
  java: { language: 'java', version: '*', fileName: 'Main.java' }
};

export function isWebLanguage(slug) {
  return slug === 'html' || slug === 'css' || slug === 'javascript';
}

export function buildWebPreviewDoc(slug, code) {
  if (slug === 'javascript') {
    const escaped = code.replace(/<\/script>/g, '<\\/script>');
    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body { margin: 0; padding: 12px; font-family: ui-monospace, monospace; background: #080c14; color: #e2e8f0; font-size: 13px; }
  .err { color: #f87171; }
  .line { padding: 2px 0; border-bottom: 1px solid rgba(148,163,184,0.12); white-space: pre-wrap; }
</style>
</head>
<body>
<div id="out"></div>
<script>
  const out = document.getElementById('out');
  const write = (cls, args) => {
    const div = document.createElement('div');
    div.className = 'line ' + (cls || '');
    div.textContent = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
    out.appendChild(div);
    parent.postMessage({ type: 'codecraft-log', text: div.textContent, isError: cls === 'err' }, '*');
  };
  console.log = (...a) => write('', a);
  console.error = (...a) => write('err', a);
  console.warn = (...a) => write('', a);
  try {
    ${escaped}
  } catch (e) {
    write('err', [e.toString()]);
  }
</script>
</body>
</html>`;
  }

  return `<!doctype html>
<html>
<head><meta charset="utf-8" /><style>body{font-family:system-ui,sans-serif;padding:14px;color:#0f172a;background:#fff;margin:0;}</style></head>
<body>${code}</body>
</html>`;
}

export async function executeCodeRemote(slug, code, stdin = '') {
  const cfg = LANGUAGE_MAP[slug];
  if (!cfg) {
    return { ok: false, stdout: '', stderr: `Unsupported language: ${slug}` };
  }
  let lastError = null;

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(EXECUTE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          language: cfg.language,
          version: cfg.version,
          files: [{ name: cfg.fileName, content: code }],
          stdin
        })
      });
      clearTimeout(timer);

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errText}`);
      }

      const data = await res.json();
      const run = data.run || {};
      const compile = data.compile || {};
      const stdout = run.stdout || '';
      const stderr = (compile.stderr || '') + (run.stderr || '');

      return {
        ok: !stderr && (run.code === 0 || run.code === undefined),
        stdout: stdout.trimEnd(),
        stderr: stderr.trimEnd()
      };
    } catch (err) {
      clearTimeout(timer);
      lastError = err;
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 600));
    }
  }

  const timedOut = lastError?.name === 'AbortError';
  return {
    ok: false,
    stdout: '',
    stderr: timedOut
      ? 'Execution timed out. The compiler may be warming up. Tap Retry.'
      : `Execution error: ${lastError?.message || 'Unable to reach the compiler. Tap Retry.'}`
  };
}
