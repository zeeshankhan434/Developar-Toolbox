import { lazy, Suspense } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getToolBySlug, TOOLS } from "@/tools/data";
import { SEOHead } from "@/components/SEOHead";
import { AdHorizontal, AdSideBar } from "@/components/AdBanner";

// Code tools
const HtmlMinifier = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.HtmlMinifier })));
const CssMinifier = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.CssMinifier })));
const JsMinifier = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.JsMinifier })));
const JsonFormatter = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.JsonFormatter })));
const HtmlValidator = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.HtmlValidator })));
const CssValidator = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.CssValidator })));
const JsObfuscator = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.JsObfuscator })));
const JsDeobfuscator = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.JsDeobfuscator })));
const CodeBeautifier = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.CodeBeautifier })));
const CodeToImage = lazy(() => import("@/tools/CodeTools").then(m => ({ default: m.CodeToImage })));

// CSS tools
const CssGradient = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.CssGradient })));
const BoxShadow = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.BoxShadow })));
const BorderRadius = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.BorderRadius })));
const ColorPalette = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.ColorPalette })));
const CssButton = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.CssButton })));
const CssAnimation = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.CssAnimation })));
const Glassmorphism = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.Glassmorphism })));
const Neumorphism = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.Neumorphism })));
const FaviconGenerator = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.FaviconGenerator })));
const ResponsivePreview = lazy(() => import("@/tools/CssTools").then(m => ({ default: m.ResponsivePreview })));

// Data tools
const Base64Encoder = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.Base64Encoder })));
const Base64Decoder = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.Base64Decoder })));
const UrlEncoder = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.UrlEncoder })));
const UrlDecoder = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.UrlDecoder })));
const NumberBaseConverter = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.NumberBaseConverter })));
const UnixTimestamp = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.UnixTimestamp })));
const CsvToJson = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.CsvToJson })));
const JsonToCsv = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.JsonToCsv })));
const XmlToJson = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.XmlToJson })));
const FakeApiGenerator = lazy(() => import("@/tools/DataTools").then(m => ({ default: m.FakeApiGenerator })));

// SEO tools
const MetaTagGenerator = lazy(() => import("@/tools/SeoTools").then(m => ({ default: m.MetaTagGenerator })));
const OpenGraphGenerator = lazy(() => import("@/tools/SeoTools").then(m => ({ default: m.OpenGraphGenerator })));
const KeywordDensity = lazy(() => import("@/tools/SeoTools").then(m => ({ default: m.KeywordDensity })));
const RobotsTxt = lazy(() => import("@/tools/SeoTools").then(m => ({ default: m.RobotsTxt })));
const SitemapGenerator = lazy(() => import("@/tools/SeoTools").then(m => ({ default: m.SitemapGenerator })));
const WebsiteSpeed = lazy(() => import("@/tools/SeoTools").then(m => ({ default: m.WebsiteSpeed })));
const BrokenLinkChecker = lazy(() => import("@/tools/SeoTools").then(m => ({ default: m.BrokenLinkChecker })));

// Utility tools
const SlugGenerator = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.SlugGenerator })));
const WordCounter = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.WordCounter })));
const PasswordGenerator = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.PasswordGenerator })));
const UuidGenerator = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.UuidGenerator })));
const TextCaseConverter = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.TextCaseConverter })));
const QrCode = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.QrCode })));
const PasswordStrength = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.PasswordStrength })));
const RandomNumber = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.RandomNumber })));
const HashGenerator = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.HashGenerator })));
const LoremIpsum = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.LoremIpsum })));
const TextDiff = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.TextDiff })));
const MarkdownToHtml = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.MarkdownToHtml })));
const RandomToken = lazy(() => import("@/tools/UtilityTools").then(m => ({ default: m.RandomToken })));

const TOOL_COMPONENTS: Record<string, React.LazyExoticComponent<() => JSX.Element>> = {
  "html-minifier": HtmlMinifier, "css-minifier": CssMinifier, "js-minifier": JsMinifier,
  "json-formatter": JsonFormatter, "html-validator": HtmlValidator, "css-validator": CssValidator,
  "js-obfuscator": JsObfuscator, "js-deobfuscator": JsDeobfuscator, "code-beautifier": CodeBeautifier,
  "code-to-image": CodeToImage, "css-gradient": CssGradient, "box-shadow": BoxShadow,
  "border-radius": BorderRadius, "color-palette": ColorPalette, "css-button": CssButton,
  "css-animation": CssAnimation, "glassmorphism": Glassmorphism, "neumorphism": Neumorphism,
  "favicon-generator": FaviconGenerator, "responsive-preview": ResponsivePreview,
  "base64-encoder": Base64Encoder, "base64-decoder": Base64Decoder, "url-encoder": UrlEncoder,
  "url-decoder": UrlDecoder, "number-base-converter": NumberBaseConverter, "unix-timestamp": UnixTimestamp,
  "csv-to-json": CsvToJson, "json-to-csv": JsonToCsv, "xml-to-json": XmlToJson,
  "fake-api-generator": FakeApiGenerator, "meta-tag-generator": MetaTagGenerator,
  "open-graph-generator": OpenGraphGenerator, "keyword-density": KeywordDensity,
  "robots-txt": RobotsTxt, "sitemap-generator": SitemapGenerator, "website-speed": WebsiteSpeed,
  "broken-link-checker": BrokenLinkChecker, "slug-generator": SlugGenerator,
  "word-counter": WordCounter, "password-generator": PasswordGenerator,
  "uuid-generator": UuidGenerator, "text-case-converter": TextCaseConverter,
  "qr-code": QrCode, "password-strength": PasswordStrength, "random-number": RandomNumber,
  "hash-generator": HashGenerator, "lorem-ipsum": LoremIpsum, "text-diff": TextDiff,
  "markdown-to-html": MarkdownToHtml, "random-token": RandomToken,
};

const CATEGORY_COLORS: Record<string, string> = {
  Code: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  CSS: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  Data: "bg-green-500/10 text-green-500 border-green-500/20",
  SEO: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  Utility: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
};

export default function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = getToolBySlug(slug);

  if (!tool) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Tool not found</h1>
        <Link href="/" className="text-primary hover:underline">← Back to Home</Link>
      </div>
    );
  }

  const ToolComponent = TOOL_COMPONENTS[slug];
  const relatedTools = TOOLS.filter(t => t.category === tool.category && t.id !== tool.id).slice(0, 4);

  return (
    <>
      <SEOHead
        title={`${tool.name} - Free Online ${tool.category} Tool`}
        description={tool.description}
        keywords={tool.keywords}
        canonicalSlug={tool.slug}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition">Home</Link>
          <span>/</span>
          <Link href={`/?category=${tool.category}`} className="hover:text-foreground transition">{tool.category} Tools</Link>
          <span>/</span>
          <span className="text-foreground">{tool.name}</span>
        </nav>

        <div className="flex gap-8">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="mb-8">
              <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition mb-4">
                  <ArrowLeft className="h-4 w-4" /> All Tools
              </Link>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${CATEGORY_COLORS[tool.category]}`}>
                      {tool.category}
                    </span>
                  </div>
                  <h1 className="text-3xl font-bold mb-2">{tool.name}</h1>
                  <p className="text-muted-foreground text-sm max-w-2xl">{tool.description}</p>
                </div>
              </div>
            </div>

            {/* Ad above tool */}
            <AdHorizontal />

            {/* Tool Component */}
            <div className="bg-card rounded-2xl border border-border p-6 mb-8">
              {ToolComponent ? (
                <Suspense fallback={<div className="flex items-center justify-center h-64 text-muted-foreground text-sm">Loading tool...</div>}>
                  <ToolComponent />
                </Suspense>
              ) : (
                <div className="text-center py-16 text-muted-foreground">Tool component not found</div>
              )}
            </div>

            {/* SEO content */}
            <div className="prose prose-sm max-w-none text-muted-foreground mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-3">About {tool.name}</h2>
              <p>{tool.description} This free online tool works entirely in your browser — no signup, no installation, and no data is sent to any server.</p>
              <h3 className="text-base font-semibold text-foreground mb-2 mt-4">How to use the {tool.name}</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Enter or paste your content in the input field above</li>
                <li>Click the action button to process your input</li>
                <li>Copy the result from the output area</li>
              </ol>
            </div>

            {/* Related tools */}
            {relatedTools.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Related {tool.category} Tools</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedTools.map(t => (
                    <Link key={t.id} href={`/tool/${t.slug}`} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:bg-muted/30 transition group">
                        <div className="flex-1">
                          <p className="font-medium text-sm group-hover:text-primary transition">{t.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{t.description}</p>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="hidden xl:block w-64 flex-shrink-0">
            <div className="sticky top-6 space-y-6">
              <AdSideBar />
              <div>
                <h3 className="font-semibold text-sm mb-3">All {tool.category} Tools</h3>
                <div className="space-y-1">
                  {TOOLS.filter(t => t.category === tool.category).map(t => (
                    <Link key={t.id} href={`/tool/${t.slug}`} className={`block px-3 py-2 rounded-lg text-sm transition ${t.id === tool.id ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}>{t.name}</Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
