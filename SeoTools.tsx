import { useState } from "react";
import { Copy, Check } from "lucide-react";

function CopyBox({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative">
      <textarea value={code} readOnly className="w-full h-48 p-3 rounded-xl border border-border bg-muted/40 text-sm font-mono resize-none focus:outline-none" />
      <button onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="absolute top-2 right-2 flex items-center gap-1 bg-background border border-border px-2 py-1 rounded text-xs hover:bg-muted transition">
        {copied ? <><Check className="h-3 w-3 text-green-500" /> Copied!</> : <><Copy className="h-3 w-3" /> Copy</>}
      </button>
    </div>
  );
}

export function MetaTagGenerator() {
  const [t, setT] = useState("My Awesome Website");
  const [d, setD] = useState("Welcome to my site. Discover amazing content and tools.");
  const [k, setK] = useState("tools, website, developer");
  const [author, setAuthor] = useState("");
  const code = `<!-- Primary Meta Tags -->\n<meta name="title" content="${t}">\n<meta name="description" content="${d}">\n<meta name="keywords" content="${k}">${author ? `\n<meta name="author" content="${author}">` : ""}\n<meta name="robots" content="index, follow">\n<meta http-equiv="Content-Type" content="text/html; charset=utf-8">\n<meta name="language" content="English">`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div><label className="text-sm font-medium mb-1.5 block">Page Title</label><input value={t} onChange={e=>setT(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Meta Description <span className="text-muted-foreground font-normal">(max 160 chars)</span></label><textarea value={d} onChange={e=>setD(e.target.value)} maxLength={160} className="w-full h-24 p-2.5 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /><p className="text-xs text-muted-foreground mt-1">{d.length}/160 characters</p></div>
        <div><label className="text-sm font-medium mb-1.5 block">Keywords</label><input value={k} onChange={e=>setK(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Author (optional)</label><input value={author} onChange={e=>setAuthor(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      </div>
      <div className="space-y-3">
        <label className="text-sm font-medium">Generated Code</label>
        <CopyBox code={code} />
        <div className="p-4 bg-muted/30 rounded-xl border border-border">
          <p className="text-sm font-semibold mb-2">Preview</p>
          <p className="text-blue-500 text-sm font-medium">{t}</p>
          <p className="text-green-600 text-xs">yourwebsite.com</p>
          <p className="text-xs text-muted-foreground mt-1">{d}</p>
        </div>
      </div>
    </div>
  );
}

export function OpenGraphGenerator() {
  const [t, setT] = useState("Article Title");
  const [d, setD] = useState("An interesting article about web development.");
  const [url, setUrl] = useState("https://example.com/article");
  const [img, setImg] = useState("https://example.com/image.jpg");
  const [ogType, setOgType] = useState("article");
  const code = `<!-- Open Graph / Facebook -->\n<meta property="og:type" content="${ogType}">\n<meta property="og:url" content="${url}">\n<meta property="og:title" content="${t}">\n<meta property="og:description" content="${d}">\n<meta property="og:image" content="${img}">\n\n<!-- Twitter -->\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:url" content="${url}">\n<meta name="twitter:title" content="${t}">\n<meta name="twitter:description" content="${d}">\n<meta name="twitter:image" content="${img}">`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div><label className="text-sm font-medium mb-1.5 block">Title</label><input value={t} onChange={e=>setT(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Description</label><textarea value={d} onChange={e=>setD(e.target.value)} className="w-full h-20 p-2.5 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Page URL</label><input value={url} onChange={e=>setUrl(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Image URL (1200x630 recommended)</label><input value={img} onChange={e=>setImg(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Type</label>
          <select value={ogType} onChange={e=>setOgType(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
            {["website","article","blog","product","profile"].map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div><label className="text-sm font-medium mb-2 block">Generated Code</label><CopyBox code={code} /></div>
    </div>
  );
}

export function KeywordDensity() {
  const [text, setText] = useState(""); const [kw, setKw] = useState(""); const [res, setRes] = useState<any>(null);
  const check = () => {
    if (!text.trim() || !kw.trim()) return;
    const words = text.toLowerCase().split(/\W+/).filter(w => w.length > 0);
    const matches = words.filter(w => w === kw.toLowerCase()).length;
    const density = ((matches / words.length) * 100).toFixed(2);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    setRes({ kw, matches, total: words.length, density, sentences, chars: text.length });
  };
  return (
    <div className="space-y-5 max-w-2xl mx-auto">
      <div><label className="text-sm font-medium mb-2 block">Text Content</label><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste your text here..." className="w-full h-48 p-3 rounded-xl border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      <div className="flex gap-3">
        <input value={kw} onChange={e=>setKw(e.target.value)} placeholder="Keyword to check" className="flex-1 p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
        <button onClick={check} className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium text-sm">Analyze</button>
      </div>
      {res && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[["Occurrences", res.matches, "text-blue-500"], ["Density", res.density+"%", res.density > 3 ? "text-red-500" : res.density > 1 ? "text-green-500" : "text-orange-500"], ["Total Words", res.total, "text-primary"], ["Characters", res.chars, "text-primary"]].map(([l, v, c]) => (
            <div key={l as string} className="p-4 bg-muted/30 rounded-xl border border-border text-center">
              <div className={`text-2xl font-bold ${c}`}>{v}</div>
              <div className="text-xs text-muted-foreground mt-1">{l}</div>
            </div>
          ))}
        </div>
      )}
      {res && (
        <div className={`p-4 rounded-xl border ${parseFloat(res.density) > 4 ? 'bg-red-500/10 border-red-500/20 text-red-600' : parseFloat(res.density) >= 1 ? 'bg-green-500/10 border-green-500/20 text-green-600' : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-600'}`}>
          <p className="text-sm font-medium">
            {parseFloat(res.density) > 4 ? "⚠ Keyword density is too high! Reduce usage to avoid over-optimization." : parseFloat(res.density) >= 1 ? "✅ Good keyword density! This is within the recommended 1-3% range." : "💡 Keyword density is low. Consider using the keyword more naturally."}
          </p>
        </div>
      )}
    </div>
  );
}

export function RobotsTxt() {
  const [userAgent, setUserAgent] = useState("*"); const [disallow, setDisallow] = useState("/admin/\n/private/"); const [allow, setAllow] = useState("/public/"); const [sitemap, setSitemap] = useState("https://example.com/sitemap.xml");
  const txt = `User-agent: ${userAgent}\n${disallow.split('\n').filter(Boolean).map(d => `Disallow: ${d}`).join('\n')}\n${allow.split('\n').filter(Boolean).map(a => `Allow: ${a}`).join('\n')}\n\nSitemap: ${sitemap}`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div><label className="text-sm font-medium mb-1.5 block">User-agent</label><input value={userAgent} onChange={e=>setUserAgent(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Disallow paths (one per line)</label><textarea value={disallow} onChange={e=>setDisallow(e.target.value)} className="w-full h-28 p-2.5 rounded-xl border border-border bg-background text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Allow paths (one per line)</label><textarea value={allow} onChange={e=>setAllow(e.target.value)} className="w-full h-20 p-2.5 rounded-xl border border-border bg-background text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div><label className="text-sm font-medium mb-1.5 block">Sitemap URL</label><input value={sitemap} onChange={e=>setSitemap(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      </div>
      <div><label className="text-sm font-medium mb-2 block">Generated robots.txt</label><CopyBox code={txt} /></div>
    </div>
  );
}

export function SitemapGenerator() {
  const [urls, setUrls] = useState("https://example.com/\nhttps://example.com/about\nhttps://example.com/contact"); const [priority, setPriority] = useState("0.8"); const [freq, setFreq] = useState("weekly");
  const today = new Date().toISOString().split('T')[0];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.split('\n').filter(Boolean).map(u => `  <url>\n    <loc>${u.trim()}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`).join('\n')}\n</urlset>`;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div><label className="text-sm font-medium mb-1.5 block">URLs (one per line)</label><textarea value={urls} onChange={e=>setUrls(e.target.value)} className="w-full h-40 p-2.5 rounded-xl border border-border bg-background text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
        <div className="flex gap-3">
          <div className="flex-1"><label className="text-sm font-medium mb-1.5 block">Priority</label>
            <select value={priority} onChange={e=>setPriority(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
              {["1.0","0.9","0.8","0.7","0.5","0.3"].map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="flex-1"><label className="text-sm font-medium mb-1.5 block">Change Freq</label>
            <select value={freq} onChange={e=>setFreq(e.target.value)} className="w-full p-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
              {["always","hourly","daily","weekly","monthly","yearly","never"].map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
        </div>
      </div>
      <div><label className="text-sm font-medium mb-2 block">Generated sitemap.xml</label><CopyBox code={xml} /></div>
    </div>
  );
}

export function WebsiteSpeed() {
  const [url, setUrl] = useState(""); const [loading, setLoading] = useState(false); const [done, setDone] = useState(false);
  const analyze = () => { setLoading(true); setTimeout(() => { setLoading(false); setDone(true); }, 1500); };
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div><label className="text-sm font-medium mb-1.5 block">Website URL</label><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://example.com" className="w-full p-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      <button onClick={analyze} disabled={!url || loading} className="w-full bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm disabled:opacity-50">{loading ? "Analyzing..." : "Analyze Speed"}</button>
      {done && (
        <div className="p-5 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
          <p className="text-sm text-yellow-700 font-medium mb-2">⚠ Browser Limitation</p>
          <p className="text-sm text-muted-foreground">Accurate speed tests require server-side analysis due to browser CORS restrictions. Use <a href="https://pagespeed.web.dev" target="_blank" rel="noopener noreferrer" className="text-primary underline">Google PageSpeed Insights</a> for detailed performance reports.</p>
        </div>
      )}
    </div>
  );
}

export function BrokenLinkChecker() {
  const [url, setUrl] = useState(""); const [loading, setLoading] = useState(false); const [done, setDone] = useState(false);
  const check = () => { setLoading(true); setTimeout(() => { setLoading(false); setDone(true); }, 1500); };
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div><label className="text-sm font-medium mb-1.5 block">Website URL</label><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://example.com" className="w-full p-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" /></div>
      <button onClick={check} disabled={!url || loading} className="w-full bg-primary text-primary-foreground px-4 py-2.5 rounded-lg hover:bg-primary/90 transition font-medium text-sm disabled:opacity-50">{loading ? "Scanning..." : "Scan Links"}</button>
      {done && (
        <div className="p-5 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
          <p className="text-sm text-yellow-700 font-medium mb-2">⚠ Browser Limitation</p>
          <p className="text-sm text-muted-foreground">Broken link scanning requires a server-side crawler due to CORS restrictions. Use <a href="https://www.deadlinkchecker.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">Dead Link Checker</a> or <a href="https://www.brokenlinkcheck.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">Broken Link Check</a> for full site scans.</p>
        </div>
      )}
    </div>
  );
}
