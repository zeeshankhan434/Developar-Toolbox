import { useState } from "react";
import { Play, Copy } from "lucide-react";

function DataIO({ input, setInput, output, run, title }: { input: string; setInput: (v: string) => void; output: string; run: () => void; title: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} className="w-full h-64 p-3 rounded-xl border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
        <button onClick={run} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm"><Play className="h-4 w-4" /> {title}</button>
      </div>
      <div className="space-y-3 relative">
        <label className="text-sm font-medium text-muted-foreground">Output</label>
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-64 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono resize-none focus:outline-none" />
          {output && <button onClick={copy} className="absolute top-2 right-2 flex items-center gap-1 bg-background border border-border px-2 py-1 rounded text-xs hover:bg-muted transition"><Copy className="h-3 w-3" /> {copied ? "Copied!" : "Copy"}</button>}
        </div>
      </div>
    </div>
  );
}

export function Base64Encoder() {
  const [input, setInput] = useState(""); const [output, setOutput] = useState("");
  const run = () => { try { setOutput(btoa(unescape(encodeURIComponent(input)))); } catch { setOutput("Error: invalid input"); } };
  return <DataIO input={input} setInput={setInput} output={output} run={run} title="Encode to Base64" />;
}

export function Base64Decoder() {
  const [input, setInput] = useState(""); const [output, setOutput] = useState("");
  const run = () => { try { setOutput(decodeURIComponent(escape(atob(input.trim())))); } catch { setOutput("Error: invalid Base64 string"); } };
  return <DataIO input={input} setInput={setInput} output={output} run={run} title="Decode from Base64" />;
}

export function UrlEncoder() {
  const [input, setInput] = useState(""); const [output, setOutput] = useState("");
  const run = () => setOutput(encodeURIComponent(input));
  return <DataIO input={input} setInput={setInput} output={output} run={run} title="Encode URL" />;
}

export function UrlDecoder() {
  const [input, setInput] = useState(""); const [output, setOutput] = useState("");
  const run = () => { try { setOutput(decodeURIComponent(input)); } catch { setOutput("Error: malformed URL encoding"); } };
  return <DataIO input={input} setInput={setInput} output={output} run={run} title="Decode URL" />;
}

export function NumberBaseConverter() {
  const [dec, setDec] = useState(""); const [hex, setHex] = useState(""); const [bin, setBin] = useState(""); const [oct, setOct] = useState("");
  const update = (val: string, base: number) => {
    const n = parseInt(val, base);
    if (isNaN(n) || val === "") { setDec(""); setHex(""); setBin(""); setOct(""); return; }
    setDec(n.toString(10)); setHex(n.toString(16).toUpperCase()); setBin(n.toString(2)); setOct(n.toString(8));
  };
  const Field = ({ label, value, onChange, base }: { label: string; value: string; onChange: (v: string, b: number) => void; base: number }) => (
    <div>
      <label className="text-sm font-medium mb-1 block">{label}</label>
      <input value={value} onChange={e => onChange(e.target.value, base)} className="w-full p-3 rounded-xl border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50" />
    </div>
  );
  return (
    <div className="max-w-xl mx-auto space-y-4 p-6 bg-muted/30 rounded-xl border border-border">
      <Field label="Decimal (Base 10)" value={dec} onChange={(v,b) => update(v,b)} base={10} />
      <Field label="Hexadecimal (Base 16)" value={hex} onChange={(v,b) => update(v,b)} base={16} />
      <Field label="Binary (Base 2)" value={bin} onChange={(v,b) => update(v,b)} base={2} />
      <Field label="Octal (Base 8)" value={oct} onChange={(v,b) => update(v,b)} base={8} />
    </div>
  );
}

export function UnixTimestamp() {
  const [ts, setTs] = useState(Math.floor(Date.now()/1000).toString()); const [result, setResult] = useState("");
  const convert = () => { const d = new Date(parseInt(ts) * 1000); setResult(isNaN(d.getTime()) ? "Invalid timestamp" : d.toUTCString() + "\n\nLocal: " + d.toLocaleString()); };
  const now = () => setTs(Math.floor(Date.now()/1000).toString());
  return (
    <div className="max-w-xl mx-auto space-y-5 p-6 bg-muted/30 rounded-xl border border-border">
      <div>
        <label className="text-sm font-medium mb-2 block">Unix Timestamp (seconds)</label>
        <div className="flex gap-2">
          <input type="number" value={ts} onChange={e => setTs(e.target.value)} className="flex-1 p-3 rounded-xl border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50" />
          <button onClick={now} className="px-4 py-2 bg-muted rounded-xl border border-border text-sm hover:bg-muted/80 transition font-medium whitespace-nowrap">Now</button>
        </div>
      </div>
      <button onClick={convert} className="w-full bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm">Convert</button>
      {result && <div className="p-4 bg-background rounded-xl border border-border font-mono text-sm whitespace-pre">{result}</div>}
    </div>
  );
}

export function CsvToJson() {
  const [input, setInput] = useState("id,name,email\n1,Alice,alice@example.com\n2,Bob,bob@example.com"); const [output, setOutput] = useState("");
  const run = () => {
    try {
      const lines = input.trim().split('\n'); const headers = lines[0].split(',').map(h => h.trim());
      const data = lines.slice(1).map(line => { const vals = line.split(','); return Object.fromEntries(headers.map((h, i) => [h, vals[i]?.trim() ?? ''])); });
      setOutput(JSON.stringify(data, null, 2));
    } catch { setOutput("Error parsing CSV"); }
  };
  return <DataIO input={input} setInput={setInput} output={output} run={run} title="Convert to JSON" />;
}

export function JsonToCsv() {
  const [input, setInput] = useState('[\n  {"id": 1, "name": "Alice"},\n  {"id": 2, "name": "Bob"}\n]'); const [output, setOutput] = useState("");
  const run = () => {
    try {
      const data = JSON.parse(input); if (!Array.isArray(data) || data.length === 0) { setOutput("Error: JSON must be a non-empty array"); return; }
      const headers = Object.keys(data[0]); const rows = data.map((row: any) => headers.map(h => JSON.stringify(row[h] ?? '')).join(','));
      setOutput([headers.join(','), ...rows].join('\n'));
    } catch (e: any) { setOutput("Error: " + e.message); }
  };
  return <DataIO input={input} setInput={setInput} output={output} run={run} title="Convert to CSV" />;
}

export function XmlToJson() {
  const [input, setInput] = useState("<root>\n  <item>\n    <id>1</id>\n    <name>Alice</name>\n  </item>\n</root>"); const [output, setOutput] = useState("");
  const run = () => {
    try {
      const parser = new DOMParser(); const doc = parser.parseFromString(input, "text/xml");
      const err = doc.querySelector("parsererror"); if (err) { setOutput("Error parsing XML: " + err.textContent); return; }
      const toObj = (node: Element): any => {
        const obj: any = {}; const children = Array.from(node.children);
        if (children.length === 0) return node.textContent?.trim() || "";
        for (const child of children) {
          const key = child.tagName; const val = toObj(child);
          if (obj[key]) { if (!Array.isArray(obj[key])) obj[key] = [obj[key]]; obj[key].push(val); } else obj[key] = val;
        }
        return obj;
      };
      setOutput(JSON.stringify(toObj(doc.documentElement), null, 2));
    } catch (e: any) { setOutput("Error: " + e.message); }
  };
  return <DataIO input={input} setInput={setInput} output={output} run={run} title="Convert XML to JSON" />;
}

export function FakeApiGenerator() {
  const [count, setCount] = useState("5"); const [output, setOutput] = useState("");
  const names = ["Alice","Bob","Charlie","Diana","Eve","Frank","Grace","Henry","Iris","Jack"];
  const generate = () => {
    const n = Math.min(parseInt(count) || 1, 100);
    const data = Array.from({ length: n }, (_, i) => ({
      id: i + 1, name: names[i % names.length] + (i >= names.length ? ` ${Math.floor(i/10)+1}` : ""),
      email: `user${i+1}@example.com`, age: Math.floor(Math.random() * 40) + 20,
      active: Math.random() > 0.3, createdAt: new Date(Date.now() - Math.random() * 1e9).toISOString().split('T')[0],
    }));
    setOutput(JSON.stringify(data, null, 2));
  };
  return (
    <div className="space-y-5">
      <div className="flex gap-3 max-w-sm">
        <input type="number" value={count} onChange={e => setCount(e.target.value)} min="1" max="100" placeholder="Count (max 100)" className="flex-1 p-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
        <button onClick={generate} className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium text-sm">Generate</button>
      </div>
      {output && (
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-96 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono resize-none focus:outline-none" />
          <button onClick={() => { navigator.clipboard.writeText(output); }} className="absolute top-2 right-2 flex items-center gap-1 bg-background border border-border px-2 py-1 rounded text-xs hover:bg-muted transition"><Copy className="h-3 w-3" /> Copy</button>
        </div>
      )}
    </div>
  );
}
