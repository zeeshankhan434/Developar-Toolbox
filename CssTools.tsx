import { useState } from "react";
import { Copy } from "lucide-react";

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <button onClick={copy} className="flex items-center gap-1 bg-background border border-border px-3 py-1.5 rounded-lg text-xs hover:bg-muted transition">
      <Copy className="h-3 w-3" /> {copied ? "Copied!" : "Copy CSS"}
    </button>
  );
}

export function CssGradient() {
  const [c1, setC1] = useState("#06b6d4");
  const [c2, setC2] = useState("#a855f7");
  const [deg, setDeg] = useState(45);
  const css = `background: linear-gradient(${deg}deg, ${c1}, ${c2});`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-5 p-6 bg-muted/30 rounded-xl border border-border">
        <div>
          <label className="text-sm font-medium mb-2 block">Color 1</label>
          <div className="flex gap-2"><input type="color" value={c1} onChange={e => setC1(e.target.value)} className="w-12 h-10 rounded-lg border border-border cursor-pointer" /><input value={c1} onChange={e => setC1(e.target.value)} className="flex-1 p-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Color 2</label>
          <div className="flex gap-2"><input type="color" value={c2} onChange={e => setC2(e.target.value)} className="w-12 h-10 rounded-lg border border-border cursor-pointer" /><input value={c2} onChange={e => setC2(e.target.value)} className="flex-1 p-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Angle: {deg}°</label>
          <input type="range" min="0" max="360" value={deg} onChange={e => setDeg(Number(e.target.value))} className="w-full accent-primary" />
        </div>
        <div className="bg-background rounded-lg border border-border p-3">
          <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap break-all">{css}</pre>
          <div className="mt-2"><CopyBtn text={css} /></div>
        </div>
      </div>
      <div className="rounded-xl border border-border min-h-60" style={{ background: `linear-gradient(${deg}deg, ${c1}, ${c2})` }} />
    </div>
  );
}

export function BoxShadow() {
  const [x, setX] = useState(10); const [y, setY] = useState(10); const [b, setB] = useState(30); const [s, setS] = useState(0); const [c, setC] = useState("#00000080");
  const css = `box-shadow: ${x}px ${y}px ${b}px ${s}px ${c};`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4 p-6 bg-muted/30 rounded-xl border border-border">
        {([["X Offset", x, setX, -50, 100], ["Y Offset", y, setY, -50, 100], ["Blur", b, setB, 0, 100], ["Spread", s, setS, -50, 100]] as const).map(([l, v, fn, min, max]) => (
          <div key={l as string}>
            <label className="text-sm font-medium mb-1 block">{l as string}: {v as number}px</label>
            <input type="range" min={min as number} max={max as number} value={v as number} onChange={e => (fn as any)(Number(e.target.value))} className="w-full accent-primary" />
          </div>
        ))}
        <div>
          <label className="text-sm font-medium mb-1 block">Color</label>
          <div className="flex gap-2">
            <input type="color" value={c} onChange={e => setC(e.target.value)} className="w-12 h-10 rounded-lg border border-border cursor-pointer" />
            <input value={c} onChange={e => setC(e.target.value)} className="flex-1 p-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none" />
          </div>
        </div>
        <div className="bg-background rounded-lg border border-border p-3">
          <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap break-all">{css}</pre>
          <div className="mt-2"><CopyBtn text={css} /></div>
        </div>
      </div>
      <div className="flex items-center justify-center min-h-60 bg-muted/40 rounded-xl border border-border">
        <div className="w-40 h-40 bg-card rounded-xl border border-border" style={{ boxShadow: `${x}px ${y}px ${b}px ${s}px ${c}` }} />
      </div>
    </div>
  );
}

export function BorderRadius() {
  const [tl, setTl] = useState(20); const [tr, setTr] = useState(20); const [br, setBr] = useState(20); const [bl, setBl] = useState(20);
  const css = `border-radius: ${tl}px ${tr}px ${br}px ${bl}px;`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4 p-6 bg-muted/30 rounded-xl border border-border">
        {([["Top Left", tl, setTl], ["Top Right", tr, setTr], ["Bottom Right", br, setBr], ["Bottom Left", bl, setBl]] as const).map(([l, v, fn]) => (
          <div key={l as string}>
            <label className="text-sm font-medium mb-1 block">{l as string}: {v as number}px</label>
            <input type="range" min="0" max="150" value={v as number} onChange={e => (fn as any)(Number(e.target.value))} className="w-full accent-primary" />
          </div>
        ))}
        <div className="bg-background rounded-lg border border-border p-3">
          <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap break-all">{css}</pre>
          <div className="mt-2"><CopyBtn text={css} /></div>
        </div>
      </div>
      <div className="flex items-center justify-center min-h-60 bg-muted/40 rounded-xl border border-border p-8">
        <div className="w-full h-40 bg-primary/60" style={{ borderRadius: `${tl}px ${tr}px ${br}px ${bl}px` }} />
      </div>
    </div>
  );
}

export function ColorPalette() {
  const [base, setBase] = useState("#6366f1");
  const hexToHsl = (hex: string) => {
    const r = parseInt(hex.slice(1,3),16)/255, g = parseInt(hex.slice(3,5),16)/255, b = parseInt(hex.slice(5,7),16)/255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b); let h=0,s=0,l=(max+min)/2;
    if (max !== min) { const d=max-min; s=l>.5?d/(2-max-min):d/(max+min); if(max===r)h=(g-b)/d+(g<b?6:0); else if(max===g)h=(b-r)/d+2; else h=(r-g)/d+4; h/=6; }
    return [Math.round(h*360), Math.round(s*100), Math.round(l*100)];
  };
  const [h, , l] = hexToHsl(base);
  const palette = [90, 70, 55, 40, 25].map(li => `hsl(${h}, 70%, ${li}%)`);
  const complementary = `hsl(${(h+180)%360}, 70%, ${l}%)`;
  const triadic = [`hsl(${(h+120)%360}, 70%, ${l}%)`, `hsl(${(h+240)%360}, 70%, ${l}%)`];
  return (
    <div className="space-y-8 max-w-2xl">
      <div className="flex gap-3 items-center">
        <input type="color" value={base} onChange={e => setBase(e.target.value)} className="w-14 h-12 rounded-xl border border-border cursor-pointer" />
        <div><p className="font-medium">Base Color</p><p className="text-sm text-muted-foreground font-mono">{base}</p></div>
      </div>
      <div>
        <h3 className="font-semibold mb-3">Tonal Palette</h3>
        <div className="flex gap-2">
          {palette.map((c, i) => (
            <div key={i} className="flex-1 text-center">
              <div className="h-16 rounded-lg mb-2 border border-border" style={{ background: c }} />
              <p className="text-xs font-mono text-muted-foreground">{c}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-3">Complementary</h3>
        <div className="flex gap-2">
          {[base, complementary].map((c, i) => (
            <div key={i} className="flex-1 text-center">
              <div className="h-16 rounded-lg mb-2 border border-border" style={{ background: c }} />
              <p className="text-xs font-mono text-muted-foreground">{c}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-3">Triadic</h3>
        <div className="flex gap-2">
          {[base, ...triadic].map((c, i) => (
            <div key={i} className="flex-1 text-center">
              <div className="h-16 rounded-lg mb-2 border border-border" style={{ background: c }} />
              <p className="text-xs font-mono text-muted-foreground">{c}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CssButton() {
  const [bg, setBg] = useState("#6366f1"); const [fg, setFg] = useState("#ffffff");
  const [px, setPx] = useState(24); const [py, setPy] = useState(12); const [r, setR] = useState(8);
  const [text, setText] = useState("Click Me");
  const css = `background: ${bg};\ncolor: ${fg};\npadding: ${py}px ${px}px;\nborder-radius: ${r}px;\nborder: none;\ncursor: pointer;\nfont-weight: 600;`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4 p-6 bg-muted/30 rounded-xl border border-border">
        <div><label className="text-sm font-medium mb-2 block">Button Text</label><input value={text} onChange={e => setText(e.target.value)} className="w-full p-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-2 block">Background</label><div className="flex gap-2"><input type="color" value={bg} onChange={e=>setBg(e.target.value)} className="w-12 h-10 rounded-lg border border-border" /><input value={bg} onChange={e=>setBg(e.target.value)} className="flex-1 p-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none" /></div></div>
        <div><label className="text-sm font-medium mb-2 block">Text Color</label><div className="flex gap-2"><input type="color" value={fg} onChange={e=>setFg(e.target.value)} className="w-12 h-10 rounded-lg border border-border" /><input value={fg} onChange={e=>setFg(e.target.value)} className="flex-1 p-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none" /></div></div>
        <div><label className="text-sm font-medium mb-1 block">Padding X: {px}px</label><input type="range" min="8" max="60" value={px} onChange={e=>setPx(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div><label className="text-sm font-medium mb-1 block">Padding Y: {py}px</label><input type="range" min="4" max="30" value={py} onChange={e=>setPy(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div><label className="text-sm font-medium mb-1 block">Border Radius: {r}px</label><input type="range" min="0" max="50" value={r} onChange={e=>setR(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div className="bg-background rounded-lg border border-border p-3">
          <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap">{css}</pre>
          <div className="mt-2"><CopyBtn text={css} /></div>
        </div>
      </div>
      <div className="flex items-center justify-center min-h-60 bg-muted/40 rounded-xl border border-border">
        <button style={{ background: bg, color: fg, padding: `${py}px ${px}px`, borderRadius: `${r}px`, border: 'none', cursor: 'pointer', fontWeight: 600 }}>{text}</button>
      </div>
    </div>
  );
}

export function CssAnimation() {
  const [dur, setDur] = useState(1); const [type, setType] = useState("bounce");
  const animations: Record<string, string> = {
    bounce: "0% { transform: translateY(0); } 50% { transform: translateY(-30px); } 100% { transform: translateY(0); }",
    spin: "0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); }",
    pulse: "0%, 100% { opacity: 1; } 50% { opacity: 0.3; }",
    shake: "0%, 100% { transform: translateX(0); } 25% { transform: translateX(-10px); } 75% { transform: translateX(10px); }",
    fade: "0% { opacity: 0; } 100% { opacity: 1; }",
  };
  const css = `@keyframes ${type} {\n  ${animations[type]}\n}\n.animated {\n  animation: ${type} ${dur}s infinite;\n}`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4 p-6 bg-muted/30 rounded-xl border border-border">
        <div><label className="text-sm font-medium mb-2 block">Animation Type</label>
          <select value={type} onChange={e=>setType(e.target.value)} className="w-full p-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
            {Object.keys(animations).map(a => <option key={a} value={a}>{a.charAt(0).toUpperCase()+a.slice(1)}</option>)}
          </select>
        </div>
        <div><label className="text-sm font-medium mb-1 block">Duration: {dur}s</label><input type="range" min={0.1} max={5} step={0.1} value={dur} onChange={e=>setDur(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div className="bg-background rounded-lg border border-border p-3">
          <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap">{css}</pre>
          <div className="mt-2"><CopyBtn text={css} /></div>
        </div>
      </div>
      <div className="flex items-center justify-center min-h-60 bg-muted/40 rounded-xl border border-border">
        <style>{`@keyframes ${type} { ${animations[type]} } .preview-anim { animation: ${type} ${dur}s infinite; }`}</style>
        <div className="w-20 h-20 bg-primary rounded-xl preview-anim" />
      </div>
    </div>
  );
}

export function Glassmorphism() {
  const [blur, setBlur] = useState(10); const [opacity, setOpacity] = useState(20); const [border, setBorder] = useState(20);
  const css = `background: rgba(255, 255, 255, ${opacity/100});\nbackdrop-filter: blur(${blur}px);\n-webkit-backdrop-filter: blur(${blur}px);\nborder: 1px solid rgba(255, 255, 255, ${border/100});\nborder-radius: 16px;`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4 p-6 bg-muted/30 rounded-xl border border-border">
        <div><label className="text-sm font-medium mb-1 block">Blur: {blur}px</label><input type="range" min="0" max="40" value={blur} onChange={e=>setBlur(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div><label className="text-sm font-medium mb-1 block">Opacity: {opacity}%</label><input type="range" min="0" max="80" value={opacity} onChange={e=>setOpacity(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div><label className="text-sm font-medium mb-1 block">Border Opacity: {border}%</label><input type="range" min="0" max="80" value={border} onChange={e=>setBorder(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div className="bg-background rounded-lg border border-border p-3">
          <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap">{css}</pre>
          <div className="mt-2"><CopyBtn text={css} /></div>
        </div>
      </div>
      <div className="flex items-center justify-center min-h-60 rounded-xl" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)' }}>
        <div className="p-8 text-white font-semibold text-lg" style={{ background: `rgba(255,255,255,${opacity/100})`, backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`, border: `1px solid rgba(255,255,255,${border/100})`, borderRadius: '16px' }}>
          Glassmorphism Card
        </div>
      </div>
    </div>
  );
}

export function Neumorphism() {
  const [bg, setBg] = useState("#e0e5ec"); const [size, setSize] = useState(20); const [dist, setDist] = useState(6);
  const css = `background: ${bg};\nborder-radius: ${size}px;\nbox-shadow: ${dist}px ${dist}px ${size}px #a3b1c6, -${dist}px -${dist}px ${size}px #ffffff;`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4 p-6 bg-muted/30 rounded-xl border border-border">
        <div><label className="text-sm font-medium mb-2 block">Background Color</label><div className="flex gap-2"><input type="color" value={bg} onChange={e=>setBg(e.target.value)} className="w-12 h-10 rounded-lg border border-border" /><input value={bg} onChange={e=>setBg(e.target.value)} className="flex-1 p-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none" /></div></div>
        <div><label className="text-sm font-medium mb-1 block">Size: {size}px</label><input type="range" min="5" max="50" value={size} onChange={e=>setSize(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div><label className="text-sm font-medium mb-1 block">Distance: {dist}px</label><input type="range" min="2" max="20" value={dist} onChange={e=>setDist(Number(e.target.value))} className="w-full accent-primary" /></div>
        <div className="bg-background rounded-lg border border-border p-3">
          <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap">{css}</pre>
          <div className="mt-2"><CopyBtn text={css} /></div>
        </div>
      </div>
      <div className="flex items-center justify-center min-h-60 rounded-xl" style={{ background: bg }}>
        <div className="w-32 h-32" style={{ background: bg, borderRadius: `${size}px`, boxShadow: `${dist}px ${dist}px ${size}px #a3b1c6, -${dist}px -${dist}px ${size}px #ffffff` }} />
      </div>
    </div>
  );
}

export function FaviconGenerator() {
  const [text, setText] = useState("🚀"); const [bg, setBg] = useState("#6366f1"); const [fg, setFg] = useState("#ffffff");
  const canvasRef = { current: null as HTMLCanvasElement | null };
  const preview = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='${encodeURIComponent(bg)}'/><text x='16' y='22' font-size='18' text-anchor='middle' fill='${encodeURIComponent(fg)}' font-family='Arial'>${text}</text></svg>`;
  const download = () => {
    const a = document.createElement('a'); a.href = preview; a.download = 'favicon.svg'; a.click();
  };
  return (
    <div className="max-w-lg space-y-6">
      <div><label className="text-sm font-medium mb-2 block">Favicon Text or Emoji</label><input value={text} onChange={e=>setText(e.target.value)} maxLength={2} className="w-full p-3 rounded-xl border border-border bg-background text-2xl text-center focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      <div className="flex gap-4">
        <div className="flex-1"><label className="text-sm font-medium mb-2 block">Background</label><div className="flex gap-2"><input type="color" value={bg} onChange={e=>setBg(e.target.value)} className="w-12 h-10 rounded-lg border border-border" /><input value={bg} onChange={e=>setBg(e.target.value)} className="flex-1 p-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none" /></div></div>
        <div className="flex-1"><label className="text-sm font-medium mb-2 block">Text Color</label><div className="flex gap-2"><input type="color" value={fg} onChange={e=>setFg(e.target.value)} className="w-12 h-10 rounded-lg border border-border" /><input value={fg} onChange={e=>setFg(e.target.value)} className="flex-1 p-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none" /></div></div>
      </div>
      <div className="flex items-center gap-6">
        <img src={preview} alt="favicon preview" className="w-16 h-16 border border-border rounded-xl" />
        <button onClick={download} className="flex-1 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm">Download SVG</button>
      </div>
    </div>
  );
}

export function ResponsivePreview() {
  const [url, setUrl] = useState("https://example.com");
  const [w, setW] = useState(375);
  const sizes = [{ l: "Mobile", w: 375 }, { l: "Tablet", w: 768 }, { l: "Desktop", w: 1280 }];
  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://example.com" className="flex-1 p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
        {sizes.map(s => <button key={s.l} onClick={()=>setW(s.w)} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${w===s.w?'bg-primary text-primary-foreground':'bg-muted hover:bg-muted/80 text-foreground'}`}>{s.l} ({s.w}px)</button>)}
      </div>
      <div className="flex justify-center bg-muted/40 border border-border rounded-xl p-6 min-h-80 overflow-auto">
        <div className="border-4 border-border rounded-xl overflow-hidden transition-all duration-300" style={{ width: Math.min(w, 700) }}>
          <iframe src={url} className="w-full h-96" title="preview" sandbox="allow-same-origin allow-scripts" />
        </div>
      </div>
      <p className="text-xs text-center text-muted-foreground">Note: Some sites block iframe embedding for security reasons.</p>
    </div>
  );
}
