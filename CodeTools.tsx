import { useState, useRef } from "react";
import { Play, Copy, Download } from "lucide-react";
import * as htmlToImage from "html-to-image";

function useToastNotify() {
  const [msg, setMsg] = useState("");
  const notify = (m: string) => { setMsg(m); setTimeout(() => setMsg(""), 2000); };
  return { msg, notify };
}

function ToolIO({ input, setInput, output, run, btnText = "Run" }: { input: string; setInput: (v: string) => void; output: string; run: () => void; lang?: string; btnText?: string }) {
  const { msg, notify } = useToastNotify();
  const copy = () => { navigator.clipboard.writeText(output); notify("Copied!"); };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {msg && <div className="fixed bottom-6 right-6 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg z-50 text-sm">{msg}</div>}
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} className="w-full h-64 p-3 rounded-xl border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
        <button onClick={run} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm">
          <Play className="h-4 w-4" /> {btnText}
        </button>
      </div>
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Output</label>
        <div className="relative">
          <textarea value={output} readOnly className="w-full h-64 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono resize-none focus:outline-none" />
          {output && (
            <button onClick={copy} className="absolute top-2 right-2 flex items-center gap-1 bg-background border border-border px-2 py-1 rounded text-xs hover:bg-muted transition">
              <Copy className="h-3 w-3" /> Copy
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function HtmlMinifier() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => {
    const r = input.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/>\s+</g, '><').trim();
    setOutput(r);
  };
  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="html" btnText="Minify HTML" />;
}

export function CssMinifier() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => {
    const r = input.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*{\s*/g, '{').replace(/\s*}\s*/g, '}').replace(/\s*:\s*/g, ':').replace(/\s*;\s*/g, ';').trim();
    setOutput(r);
  };
  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="css" btnText="Minify CSS" />;
}

export function JsMinifier() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => {
    const r = input.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '').replace(/\s+/g, ' ').trim();
    setOutput(r);
  };
  return <ToolIO input={input} setInput={setInput} output={output} run={run} btnText="Minify JS" />;
}

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [err, setErr] = useState("");
  const run = () => {
    setErr("");
    try {
      setOutput(JSON.stringify(JSON.parse(input), null, 2));
    } catch (e: any) { setErr(e.message); }
  };
  return (
    <div>
      {err && <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm border border-destructive/20">{err}</div>}
      <ToolIO input={input} setInput={setInput} output={output} run={run} lang="json" btnText="Format JSON" />
    </div>
  );
}

export function HtmlValidator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => {
    const errors: string[] = [];
    if (!input.includes("<!DOCTYPE html>")) errors.push("⚠ Missing <!DOCTYPE html>");
    if (!input.includes("<html")) errors.push("⚠ Missing <html> tag");
    if (!input.includes("<head")) errors.push("⚠ Missing <head> tag");
    if (!input.includes("<body")) errors.push("⚠ Missing <body> tag");
    const opens = (input.match(/<[a-z][a-z0-9]*[^\/]*>/gi) || []).length;
    const closes = (input.match(/<\/[a-z][a-z0-9]*>/gi) || []).length;
    if (Math.abs(opens - closes) > 2) errors.push(`⚠ Possible unclosed tags (${opens} open, ${closes} close)`);
    setOutput(errors.length ? errors.join("\n") : "✅ No basic HTML errors found!");
  };
  return <ToolIO input={input} setInput={setInput} output={output} run={run} btnText="Validate HTML" />;
}

export function CssValidator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => {
    const errors: string[] = [];
    const op = (input.match(/\{/g) || []).length;
    const cl = (input.match(/\}/g) || []).length;
    if (op !== cl) errors.push(`⚠ Mismatched braces: ${op} open, ${cl} close`);
    const lines = input.split('\n');
    lines.forEach((line, i) => { if (line.includes(':') && !line.includes('{') && !line.trim().endsWith(';') && line.trim().length > 0) errors.push(`⚠ Line ${i+1}: possibly missing semicolon`); });
    setOutput(errors.length ? errors.join("\n") : "✅ No basic CSS errors found!");
  };
  return <ToolIO input={input} setInput={setInput} output={output} run={run} btnText="Validate CSS" />;
}

export function JsObfuscator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => setOutput(`eval(atob('${btoa(input)}'));`);
  return <ToolIO input={input} setInput={setInput} output={output} run={run} btnText="Obfuscate JS" />;
}

export function JsDeobfuscator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [err, setErr] = useState("");
  const run = () => {
    setErr("");
    const m = input.match(/atob\(['"]([^'"]+)['"]\)/);
    if (m?.[1]) { try { setOutput(atob(m[1])); } catch { setErr("Failed to decode"); } }
    else setErr("Could not detect obfuscation pattern. Only supports simple atob() wrapping.");
  };
  return (
    <div>
      {err && <div className="mb-4 p-3 bg-yellow-500/10 text-yellow-600 rounded-lg text-sm border border-yellow-500/20">{err}</div>}
      <ToolIO input={input} setInput={setInput} output={output} run={run} btnText="Deobfuscate JS" />
    </div>
  );
}

export function CodeBeautifier() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => {
    let r = ''; let indent = 0;
    for (let i = 0; i < input.length; i++) {
      const c = input[i];
      if (c === '{' || c === '[') { indent++; r += c + '\n' + '  '.repeat(indent); }
      else if (c === '}' || c === ']') { indent = Math.max(0, indent - 1); r += '\n' + '  '.repeat(indent) + c; }
      else if (c === ';') { r += c + '\n' + '  '.repeat(indent); }
      else r += c;
    }
    setOutput(r.replace(/\n\s*\n/g, '\n'));
  };
  return <ToolIO input={input} setInput={setInput} output={output} run={run} btnText="Beautify Code" />;
}

export function CodeToImage() {
  const [input, setInput] = useState("function helloWorld() {\n  console.log('Hello, World!');\n}");
  const codeRef = useRef<HTMLDivElement>(null);
  const { msg, notify } = useToastNotify();

  const download = async () => {
    if (!codeRef.current) return;
    try {
      const url = await htmlToImage.toPng(codeRef.current, { pixelRatio: 2 });
      const a = document.createElement('a'); a.href = url; a.download = 'code.png'; a.click();
      notify("Downloaded!");
    } catch { notify("Failed to capture"); }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {msg && <div className="fixed bottom-6 right-6 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg z-50 text-sm">{msg}</div>}
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Source Code</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} className="w-full h-64 p-3 rounded-xl border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
        <button onClick={download} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm">
          <Download className="h-4 w-4" /> Export as PNG
        </button>
      </div>
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Preview</label>
        <div className="bg-muted/40 p-6 rounded-xl flex items-center justify-center min-h-64 overflow-auto border border-border">
          <div ref={codeRef} className="p-6 bg-[#1e1e2e] rounded-xl shadow-2xl min-w-[280px]">
            <div className="flex gap-1.5 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <pre className="text-[#cdd6f4] text-sm font-mono whitespace-pre-wrap leading-relaxed">{input || ' '}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
