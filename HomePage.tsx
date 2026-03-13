import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Search, Code2, Palette, Database, BarChart2, Wrench, Zap, ChevronRight } from "lucide-react";
import { TOOLS, CATEGORIES, type Category } from "@/tools/data";
import { SEOHead } from "@/components/SEOHead";
import { AdHorizontal } from "@/components/AdBanner";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Code: <Code2 className="h-4 w-4" />,
  CSS: <Palette className="h-4 w-4" />,
  Data: <Database className="h-4 w-4" />,
  SEO: <BarChart2 className="h-4 w-4" />,
  Utility: <Wrench className="h-4 w-4" />,
};

const CATEGORY_COLORS: Record<string, string> = {
  Code: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  CSS: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  Data: "bg-green-500/10 text-green-500 border-green-500/20",
  SEO: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  Utility: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
};

const CARD_ACCENT: Record<string, string> = {
  Code: "group-hover:border-blue-500/50",
  CSS: "group-hover:border-purple-500/50",
  Data: "group-hover:border-green-500/50",
  SEO: "group-hover:border-orange-500/50",
  Utility: "group-hover:border-cyan-500/50",
};

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("All");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return TOOLS.filter(t => {
      const matchCat = category === "All" || t.category === category;
      const matchSearch = !q || t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.keywords.some(k => k.includes(q));
      return matchCat && matchSearch;
    });
  }, [search, category]);

  const grouped = useMemo(() => {
    if (category !== "All" || search) return { [category === "All" ? "Results" : category]: filtered };
    const g: Record<string, typeof TOOLS> = {};
    for (const cat of ["Code", "CSS", "Data", "SEO", "Utility"]) {
      g[cat] = TOOLS.filter(t => t.category === cat);
    }
    return g;
  }, [filtered, category, search]);

  return (
    <>
      <SEOHead
        title="Developer Toolbox Hub - 50+ Free Online Developer Tools"
        description="Free online developer tools: HTML/CSS/JS minifiers, JSON formatter, Base64 encoder, QR code generator, password generator, SEO meta tag generator and 50+ more tools."
        keywords={["developer tools", "online tools", "free developer tools", "web tools", "coding tools", "devtools", "programmer tools"]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 border border-primary/20">
            <Zap className="h-3.5 w-3.5" />
            50+ Free Tools — No Login Required
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Developer Toolbox<br />
            <span className="text-primary">Hub</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Your all-in-one collection of free online developer tools. Minify, format, convert, generate — everything a developer needs, right in your browser.
          </p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search tools... (e.g. JSON, Base64, QR Code)"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-base shadow-sm"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => { setCategory(cat); setSearch(""); }}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                  category === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {cat !== "All" && CATEGORY_ICONS[cat]}
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <AdHorizontal />

        {Object.entries(grouped).map(([cat, tools]) => (
          <div key={cat} className="mb-14">
            {cat !== "Results" && (
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg border ${CATEGORY_COLORS[cat]}`}>
                  {CATEGORY_ICONS[cat]}
                </div>
                <div>
                  <h2 className="text-xl font-bold">{cat} Tools</h2>
                  <p className="text-sm text-muted-foreground">{tools.length} tools</p>
                </div>
              </div>
            )}
            {(search || category !== "All") && (
              <p className="text-muted-foreground mb-4 text-sm">{tools.length} tool{tools.length !== 1 ? "s" : ""} found</p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {tools.map(tool => (
                <Link key={tool.id} href={`/tool/${tool.slug}`}>
                  <div className={`group relative p-5 rounded-xl border border-border bg-card hover:shadow-md transition-all duration-200 cursor-pointer h-full flex flex-col ${CARD_ACCENT[tool.category]}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${CATEGORY_COLORS[tool.category]}`}>
                        {CATEGORY_ICONS[tool.category]}
                        {tool.category}
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm leading-snug mb-2">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                      {tool.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            {cat !== "Results" && cat !== Object.keys(grouped)[Object.keys(grouped).length - 1] && (
              <div className="mt-10">
                <AdHorizontal />
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No tools found</h3>
            <p className="text-muted-foreground">Try a different search term</p>
          </div>
        )}
      </div>
    </>
  );
}
