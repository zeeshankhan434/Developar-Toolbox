import { Link } from "wouter";
import { Code2, Github, Twitter, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <Code2 className="h-4 w-4 text-primary-foreground" />
              </div>
              DevToolbox<span className="text-primary">Hub</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm">
            {["Code", "CSS", "Data", "SEO", "Utility"].map(cat => (
              <Link key={cat} href={`/?cat=${cat}`} className="px-3 py-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition">{cat}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setDark(!dark)} className="p-2 rounded-lg hover:bg-muted/50 transition text-muted-foreground hover:text-foreground">
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 font-bold mb-3"><div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center"><Code2 className="h-3.5 w-3.5 text-primary-foreground" /></div>DevToolboxHub</Link>
              <p className="text-sm text-muted-foreground">Free online developer tools. Minify, format, convert, and generate code — all in your browser, no account required.</p>
            </div>
            {[
              ["Code Tools", ["HTML Minifier", "CSS Minifier", "JS Minifier", "JSON Formatter"]],
              ["CSS Tools", ["Gradient Generator", "Box Shadow", "Border Radius", "Color Palette"]],
              ["Data Tools", ["Base64 Encoder", "URL Encoder", "CSV to JSON", "UUID Generator"]],
              ["Utility Tools", ["Password Generator", "QR Code", "Word Counter", "Hash Generator"]],
            ].map(([cat, items]) => (
              <div key={cat as string}>
                <h3 className="font-semibold text-sm mb-3">{cat}</h3>
                <ul className="space-y-1.5">
                  {(items as string[]).map(item => {
                    const slug = item.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                    return <li key={item}><Link href={`/tool/${slug}`} className="text-xs text-muted-foreground hover:text-foreground transition">{item}</Link></li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© 2025 DevToolboxHub. All rights reserved. All tools are free and work entirely in your browser.</p>
            <p>Built for developers, by developers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
