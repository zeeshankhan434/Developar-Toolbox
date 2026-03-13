import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { RefreshCw, Copy } from "lucide-react";

export function SlugGenerator() {
  const [input, setInput] = useState("Hello World! This is a Test");
  const slug = input.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(slug); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div><label className="text-sm font-medium mb-2 block">Input Text</label><input value={input} onChange={e=>setInput(e.target.value)} className="w-full p-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      <div><label className="text-sm font-medium mb-2 block">Generated Slug</label>
        <div className="flex gap-2">
          <input value={slug} readOnly className="flex-1 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono text-primary focus:outline-none" />
          <button onClick={copy} className="px-4 py-2.5 flex items-center gap-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-sm font-medium"><Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy"}</button>
        </div>
      </div>
    </div>
  );
}

export function WordCounter() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length; const charsNoSpace = text.replace(/\s/g, '').length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
  const readTime = Math.ceil(words / 200);
  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Start typing or paste your text here..." className="w-full h-64 p-3 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" />
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[["Words", words, "text-primary"], ["Characters", chars, "text-blue-500"], ["No Spaces", charsNoSpace, "text-purple-500"], ["Sentences", sentences, "text-green-500"], ["Read Time", `~${readTime}min`, "text-orange-500"]].map(([l, v, c]) => (
          <div key={l as string} className="p-4 bg-muted/30 rounded-xl border border-border text-center">
            <div className={`text-2xl font-bold ${c}`}>{v}</div>
            <div className="text-xs text-muted-foreground mt-1">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PasswordGenerator() {
  const [len, setLen] = useState(16); const [pass, setPass] = useState(""); const [opts, setOpts] = useState({ upper: true, lower: true, numbers: true, symbols: true });
  const generate = () => {
    let charset = "";
    if (opts.upper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (opts.lower) charset += "abcdefghijklmnopqrstuvwxyz";
    if (opts.numbers) charset += "0123456789";
    if (opts.symbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    if (!charset) return;
    const arr = new Uint8Array(len);
    crypto.getRandomValues(arr);
    setPass(Array.from(arr).map(n => charset[n % charset.length]).join(''));
  };
  const strength = !pass ? 0 : (opts.upper?1:0)+(opts.lower?1:0)+(opts.numbers?1:0)+(opts.symbols?1:0)+(len >= 12?1:0)+(len >= 16?1:0);
  const strengthLabel = ["", "Very Weak", "Weak", "Fair", "Good", "Strong", "Very Strong"][Math.min(strength, 6)];
  const strengthColor = ["", "bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-lime-500", "bg-green-500", "bg-emerald-500"][Math.min(strength, 6)];
  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div><label className="text-sm font-medium mb-1 block">Length: {len}</label><input type="range" min="6" max="64" value={len} onChange={e=>setLen(Number(e.target.value))} className="w-full accent-primary" /></div>
      <div className="grid grid-cols-2 gap-3">
        {(Object.keys(opts) as (keyof typeof opts)[]).map(k => (
          <label key={k} className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={opts[k]} onChange={e=>setOpts(o=>({...o,[k]:e.target.checked}))} className="accent-primary w-4 h-4" />
            <span className="text-sm capitalize">{k === 'upper' ? 'Uppercase (A-Z)' : k === 'lower' ? 'Lowercase (a-z)' : k === 'numbers' ? 'Numbers (0-9)' : 'Symbols (!@#$)'}</span>
          </label>
        ))}
      </div>
      <button onClick={generate} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm"><RefreshCw className="h-4 w-4" /> Generate Password</button>
      {pass && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <input value={pass} readOnly className="flex-1 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono focus:outline-none" />
            <button onClick={()=>navigator.clipboard.writeText(pass)} className="px-3 py-2 bg-background border border-border rounded-lg text-sm hover:bg-muted transition"><Copy className="h-4 w-4" /></button>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden"><div className={`h-full transition-all ${strengthColor}`} style={{width: `${(strength/6)*100}%`}} /></div>
            <span className="text-xs text-muted-foreground">{strengthLabel}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function UuidGenerator() {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(1);
  const generate = () => setUuids(Array.from({length: count}, () => crypto.randomUUID()));
  return (
    <div className="max-w-xl mx-auto space-y-5 text-center">
      <div className="flex gap-3 justify-center">
        <input type="number" min="1" max="10" value={count} onChange={e=>setCount(Math.min(10,Math.max(1,parseInt(e.target.value)||1)))} className="w-20 p-2.5 rounded-xl border border-border bg-background text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary/50" />
        <button onClick={generate} className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm"><RefreshCw className="h-4 w-4" /> Generate UUID v4</button>
      </div>
      {uuids.length > 0 && (
        <div className="space-y-2">
          {uuids.map((u, i) => (
            <div key={i} className="flex items-center gap-2">
              <input value={u} readOnly className="flex-1 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono text-center text-primary focus:outline-none" />
              <button onClick={()=>navigator.clipboard.writeText(u)} className="px-2 py-2 bg-background border border-border rounded-lg text-sm hover:bg-muted transition"><Copy className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function TextCaseConverter() {
  const [text, setText] = useState("Hello World! This is a sample text.");
  const ops = [
    { label: "UPPERCASE", fn: (t: string) => t.toUpperCase() },
    { label: "lowercase", fn: (t: string) => t.toLowerCase() },
    { label: "Title Case", fn: (t: string) => t.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()) },
    { label: "Sentence case", fn: (t: string) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() },
    { label: "camelCase", fn: (t: string) => t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()) },
    { label: "snake_case", fn: (t: string) => t.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '') },
    { label: "kebab-case", fn: (t: string) => t.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') },
    { label: "Reverse", fn: (t: string) => t.split('').reverse().join('') },
  ];
  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full h-36 p-3 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" />
      <div className="flex flex-wrap gap-2">
        {ops.map(op => <button key={op.label} onClick={()=>setText(op.fn(text))} className="px-4 py-2 bg-muted hover:bg-muted/80 border border-border rounded-lg text-sm font-medium transition">{op.label}</button>)}
      </div>
    </div>
  );
}

export function QrCode() {
  const [text, setText] = useState("https://devtoolboxhub.com");
  const download = () => {
    const svg = document.querySelector('.qr-svg') as SVGElement;
    if (!svg) return;
    const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'qr-code.svg'; a.click();
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full h-36 p-3 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="URL, text, contact info..." />
        <button onClick={download} className="w-full bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm">Download QR Code (SVG)</button>
      </div>
      <div className="flex items-center justify-center p-8 bg-white rounded-2xl border border-border">
        <QRCodeSVG value={text || ' '} size={220} className="qr-svg" />
      </div>
    </div>
  );
}

export function PasswordStrength() {
  const [pass, setPass] = useState("");
  const checks = [
    { label: "At least 8 characters", ok: pass.length >= 8 },
    { label: "Uppercase letters (A-Z)", ok: /[A-Z]/.test(pass) },
    { label: "Lowercase letters (a-z)", ok: /[a-z]/.test(pass) },
    { label: "Numbers (0-9)", ok: /[0-9]/.test(pass) },
    { label: "Special characters (!@#$)", ok: /[^A-Za-z0-9]/.test(pass) },
    { label: "At least 12 characters", ok: pass.length >= 12 },
  ];
  const score = checks.filter(c => c.ok).length;
  const labels = ["Very Weak", "Weak", "Fair", "Good", "Strong", "Very Strong"];
  const colors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-lime-500", "bg-green-500", "bg-emerald-500"];
  return (
    <div className="max-w-md mx-auto space-y-5">
      <div><label className="text-sm font-medium mb-2 block">Enter Password</label><input type="text" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Type your password..." className="w-full p-3 rounded-xl border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      {pass && (
        <>
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium"><span>Strength</span><span>{labels[Math.max(0,score-1)]}</span></div>
            <div className="h-3 bg-muted rounded-full overflow-hidden"><div className={`h-full transition-all ${colors[Math.max(0,score-1)]}`} style={{width:`${(score/6)*100}%`}} /></div>
          </div>
          <div className="space-y-2">
            {checks.map(c => (
              <div key={c.label} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center text-white text-xs ${c.ok?'bg-green-500':'bg-muted border border-border'}`}>{c.ok && "✓"}</div>
                <span className={`text-sm ${c.ok?'text-foreground':'text-muted-foreground'}`}>{c.label}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function RandomNumber() {
  const [min, setMin] = useState("1"); const [max, setMax] = useState("100"); const [count, setCount] = useState("1"); const [results, setResults] = useState<number[]>([]);
  const generate = () => {
    const mn = parseInt(min), mx = parseInt(max), ct = Math.min(parseInt(count)||1, 100);
    if (isNaN(mn) || isNaN(mx) || mn > mx) return;
    setResults(Array.from({length: ct}, () => Math.floor(Math.random() * (mx - mn + 1)) + mn));
  };
  return (
    <div className="max-w-md mx-auto space-y-5">
      <div className="grid grid-cols-3 gap-3">
        <div><label className="text-sm font-medium mb-1 block">Min</label><input type="number" value={min} onChange={e=>setMin(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1 block">Max</label><input type="number" value={max} onChange={e=>setMax(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1 block">Count</label><input type="number" min="1" max="100" value={count} onChange={e=>setCount(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      </div>
      <button onClick={generate} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm"><RefreshCw className="h-4 w-4" /> Generate</button>
      {results.length > 0 && <div className="flex flex-wrap gap-2 justify-center">{results.map((r, i) => <span key={i} className="text-3xl font-bold text-primary bg-muted/30 rounded-xl px-6 py-4 border border-border">{r}</span>)}</div>}
    </div>
  );
}

export function HashGenerator() {
  const [input, setInput] = useState(""); const [hashes, setHashes] = useState<Record<string, string>>({});
  const generate = async () => {
    if (!input) return;
    const enc = new TextEncoder();
    const buf = enc.encode(input);
    const results: Record<string, string> = {};
    for (const alg of ["SHA-1", "SHA-256", "SHA-384", "SHA-512"]) {
      const hash = await crypto.subtle.digest(alg, buf);
      results[alg] = Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2,'0')).join('');
    }
    setHashes(results);
  };
  return (
    <div className="space-y-5 max-w-2xl mx-auto">
      <div className="flex gap-3">
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Enter text to hash..." className="flex-1 p-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" onKeyDown={e=>e.key==='Enter'&&generate()} />
        <button onClick={generate} className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium text-sm">Hash</button>
      </div>
      {Object.entries(hashes).map(([alg, hash]) => (
        <div key={alg} className="p-4 bg-muted/30 rounded-xl border border-border">
          <div className="flex justify-between items-center mb-2"><span className="text-sm font-semibold">{alg}</span><button onClick={()=>navigator.clipboard.writeText(hash)} className="text-xs text-primary hover:underline">Copy</button></div>
          <p className="text-xs font-mono text-muted-foreground break-all">{hash}</p>
        </div>
      ))}
    </div>
  );
}

export function LoremIpsum() {
  const [count, setCount] = useState(3); const [type, setType] = useState<"paragraphs"|"sentences"|"words">("paragraphs"); const [output, setOutput] = useState("");
  const words = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident".split(' ');
  const rw = (n: number) => Array.from({length: n}, () => words[Math.floor(Math.random()*words.length)]).join(' ');
  const rs = () => rw(Math.floor(Math.random()*10)+5)+'.';
  const rp = () => Array.from({length: Math.floor(Math.random()*4)+3}, () => rs()).join(' ');
  const generate = () => {
    if (type === "paragraphs") setOutput(Array.from({length: count}, () => rp()).join('\n\n'));
    else if (type === "sentences") setOutput(Array.from({length: count}, () => rs()).join(' '));
    else setOutput(rw(count));
  };
  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div className="flex flex-wrap gap-3">
        <div className="flex gap-2 items-center"><label className="text-sm font-medium">Count</label><input type="number" min="1" max="20" value={count} onChange={e=>setCount(Number(e.target.value))} className="w-20 p-2 rounded-lg border border-border bg-background text-sm focus:outline-none" /></div>
        <select value={type} onChange={e=>setType(e.target.value as any)} className="p-2 rounded-lg border border-border bg-background text-sm focus:outline-none">
          <option value="paragraphs">Paragraphs</option><option value="sentences">Sentences</option><option value="words">Words</option>
        </select>
        <button onClick={generate} className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium text-sm">Generate</button>
      </div>
      {output && (
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-64 p-3 rounded-xl border border-border bg-muted/40 text-sm resize-none focus:outline-none" />
          <button onClick={()=>navigator.clipboard.writeText(output)} className="absolute top-2 right-2 flex items-center gap-1 bg-background border border-border px-2 py-1 rounded text-xs hover:bg-muted transition"><Copy className="h-3 w-3" /> Copy</button>
        </div>
      )}
    </div>
  );
}

export function TextDiff() {
  const [a, setA] = useState("The quick brown fox\njumps over the lazy dog"); const [b, setB] = useState("The quick red fox\njumped over the lazy cat");
  const diff = () => {
    const lA = a.split('\n'); const lB = b.split('\n');
    const maxLen = Math.max(lA.length, lB.length);
    const result: {type: string; text: string}[] = [];
    for (let i = 0; i < maxLen; i++) {
      if (i >= lA.length) result.push({ type: 'add', text: `+ ${lB[i]}` });
      else if (i >= lB.length) result.push({ type: 'remove', text: `- ${lA[i]}` });
      else if (lA[i] !== lB[i]) { result.push({ type: 'remove', text: `- ${lA[i]}` }); result.push({ type: 'add', text: `+ ${lB[i]}` }); }
      else result.push({ type: 'same', text: `  ${lA[i]}` });
    }
    return result;
  };
  const d = diff();
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="text-sm font-medium mb-2 block">Original Text</label><textarea value={a} onChange={e=>setA(e.target.value)} className="w-full h-48 p-3 rounded-xl border border-border bg-background text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-2 block">Modified Text</label><textarea value={b} onChange={e=>setB(e.target.value)} className="w-full h-48 p-3 rounded-xl border border-border bg-background text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      </div>
      <div><label className="text-sm font-medium mb-2 block">Diff Output</label>
        <div className="rounded-xl border border-border bg-muted/30 p-4 font-mono text-sm space-y-0.5">
          {d.map((line, i) => (
            <div key={i} className={line.type === 'add' ? 'text-green-600 bg-green-500/10 px-2 rounded' : line.type === 'remove' ? 'text-red-500 bg-red-500/10 px-2 rounded' : 'text-muted-foreground px-2'}>{line.text}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MarkdownToHtml() {
  const [md, setMd] = useState("# Hello World\n\nThis is **bold** and *italic* text.\n\n- Item 1\n- Item 2\n\n[Link](https://example.com)");
  const toHtml = (md: string) => md
    .replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>').replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^- (.+)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>').replace(/^(?!<[hul])/gm, '');
  const html = toHtml(md);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div><label className="text-sm font-medium mb-2 block">Markdown</label><textarea value={md} onChange={e=>setMd(e.target.value)} className="w-full h-80 p-3 rounded-xl border border-border bg-background text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      <div className="space-y-3">
        <label className="text-sm font-medium block">HTML Preview</label>
        <div className="h-40 p-3 rounded-xl border border-border bg-muted/30 overflow-auto prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
        <label className="text-sm font-medium block">HTML Source</label>
        <div className="relative">
          <textarea value={html} readOnly className="w-full h-32 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono resize-none focus:outline-none" />
          <button onClick={()=>navigator.clipboard.writeText(html)} className="absolute top-2 right-2 flex items-center gap-1 bg-background border border-border px-2 py-1 rounded text-xs hover:bg-muted transition"><Copy className="h-3 w-3" /> Copy</button>
        </div>
      </div>
    </div>
  );
}

export function RandomToken() {
  const [len, setLen] = useState(32); const [type, setType] = useState("hex"); const [token, setToken] = useState(""); const [copied, setCopied] = useState(false);
  const generate = () => {
    const arr = new Uint8Array(len);
    crypto.getRandomValues(arr);
    let t = "";
    if (type === "hex") t = Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, len);
    else if (type === "base64") t = btoa(String.fromCharCode(...arr)).replace(/[+=\/]/g, '').slice(0, len);
    else t = Array.from(arr).map(b => "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"[b % 62]).join('').slice(0, len);
    setToken(t);
  };
  const copy = () => { navigator.clipboard.writeText(token); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div className="flex gap-3">
        <div className="flex-1"><label className="text-sm font-medium mb-1 block">Length: {len}</label><input type="range" min="8" max="128" value={len} onChange={e=>setLen(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div><label className="text-sm font-medium mb-1 block">Format</label>
          <select value={type} onChange={e=>setType(e.target.value)} className="p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
            <option value="hex">Hex</option><option value="base64">Base64</option><option value="alphanumeric">Alphanumeric</option>
          </select>
        </div>
      </div>
      <button onClick={generate} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm"><RefreshCw className="h-4 w-4" /> Generate Token</button>
      {token && (
        <div>
          <div className="flex gap-2">
            <input value={token} readOnly className="flex-1 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono text-primary focus:outline-none" />
            <button onClick={copy} className="px-4 py-2.5 flex items-center gap-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-sm font-medium"><Copy className="h-4 w-4" />{copied?"Copied!":"Copy"}</button>
          </div>
        </div>
      )}
    </div>
  );
}
