export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  keywords: string[];
  slug: string;
}

export const TOOLS: Tool[] = [
  // Code Tools
  { id: "html-minifier", name: "HTML Minifier", description: "Minify HTML code by removing comments, extra whitespace, and blank lines to reduce file size.", category: "Code", keywords: ["html", "minify", "compress", "minifier", "html minifier", "optimize html"], slug: "html-minifier" },
  { id: "css-minifier", name: "CSS Minifier", description: "Minify and compress CSS stylesheets online. Remove whitespace, comments and unnecessary characters.", category: "Code", keywords: ["css", "minify", "compress", "css minifier", "optimize css", "minify stylesheet"], slug: "css-minifier" },
  { id: "js-minifier", name: "JavaScript Minifier", description: "Minify and compress JavaScript code online. Remove comments and whitespace to reduce JS file size.", category: "Code", keywords: ["javascript", "js", "minify", "minifier", "compress", "js minifier", "minify js"], slug: "js-minifier" },
  { id: "json-formatter", name: "JSON Formatter", description: "Format, beautify and validate JSON data online. Pretty print JSON with proper indentation.", category: "Code", keywords: ["json", "formatter", "beautify", "format json", "json validator", "pretty print json"], slug: "json-formatter" },
  { id: "html-validator", name: "HTML Validator", description: "Validate HTML code for errors and missing tags. Check HTML syntax and structure online.", category: "Code", keywords: ["html", "validator", "validate", "html checker", "html validation", "check html"], slug: "html-validator" },
  { id: "css-validator", name: "CSS Validator", description: "Validate CSS code for syntax errors and mismatched braces. Check your stylesheet online.", category: "Code", keywords: ["css", "validator", "validate css", "css checker", "css validation", "check css"], slug: "css-validator" },
  { id: "js-obfuscator", name: "JS Obfuscator", description: "Obfuscate JavaScript code online to protect your source code from being read.", category: "Code", keywords: ["javascript", "obfuscator", "obfuscate js", "protect code", "js protection"], slug: "js-obfuscator" },
  { id: "js-deobfuscator", name: "JS Deobfuscator", description: "Deobfuscate and decode obfuscated JavaScript code online.", category: "Code", keywords: ["javascript", "deobfuscator", "deobfuscate", "decode js", "reverse obfuscation"], slug: "js-deobfuscator" },
  { id: "code-beautifier", name: "Code Beautifier", description: "Beautify and format code online. Pretty print and indent code automatically.", category: "Code", keywords: ["code", "beautifier", "format code", "indent code", "code formatter", "beautify code"], slug: "code-beautifier" },
  { id: "code-to-image", name: "Code to Image", description: "Convert code snippets to beautiful PNG images for sharing on social media.", category: "Code", keywords: ["code", "image", "screenshot", "code snippet image", "code to png", "code screenshot"], slug: "code-to-image" },

  // CSS Tools
  { id: "css-gradient", name: "CSS Gradient Generator", description: "Generate beautiful CSS linear gradients online. Pick colors and create gradient code instantly.", category: "CSS", keywords: ["css", "gradient", "gradient generator", "linear gradient", "css gradient", "background gradient"], slug: "css-gradient" },
  { id: "box-shadow", name: "Box Shadow Generator", description: "Generate CSS box-shadow code visually. Customize offset, blur, spread and color with live preview.", category: "CSS", keywords: ["css", "box shadow", "shadow generator", "box-shadow", "drop shadow css"], slug: "box-shadow" },
  { id: "border-radius", name: "Border Radius Generator", description: "Generate CSS border-radius values with a visual editor. Create custom rounded corners.", category: "CSS", keywords: ["css", "border radius", "rounded corners", "border-radius generator", "css border radius"], slug: "border-radius" },
  { id: "color-palette", name: "Color Palette Generator", description: "Generate harmonious color palettes for your design projects online.", category: "CSS", keywords: ["color", "palette", "color palette", "color scheme", "color generator", "palette generator"], slug: "color-palette" },
  { id: "css-button", name: "CSS Button Generator", description: "Generate custom CSS buttons with gradients, shadows and hover effects online.", category: "CSS", keywords: ["css", "button", "button generator", "css button", "styled button", "custom button css"], slug: "css-button" },
  { id: "css-animation", name: "CSS Animation Generator", description: "Create CSS keyframe animations online with a visual editor.", category: "CSS", keywords: ["css", "animation", "keyframes", "css animation", "animate css", "animation generator"], slug: "css-animation" },
  { id: "glassmorphism", name: "Glassmorphism Generator", description: "Generate glassmorphism CSS effects with backdrop-filter and transparency online.", category: "CSS", keywords: ["glassmorphism", "glass effect", "backdrop filter", "css glass", "frosted glass css"], slug: "glassmorphism" },
  { id: "neumorphism", name: "Neumorphism Generator", description: "Generate neumorphism soft UI CSS effects online with live preview.", category: "CSS", keywords: ["neumorphism", "soft ui", "neumorphic", "soft shadows css", "neumorphism generator"], slug: "neumorphism" },
  { id: "favicon-generator", name: "Favicon Generator", description: "Generate favicon.ico and PNG icons for your website from text or emoji.", category: "CSS", keywords: ["favicon", "favicon generator", "website icon", "ico file", "create favicon"], slug: "favicon-generator" },
  { id: "responsive-preview", name: "Responsive Preview", description: "Preview any website in different screen sizes and devices online.", category: "CSS", keywords: ["responsive", "responsive preview", "mobile preview", "screen size", "device preview"], slug: "responsive-preview" },

  // Data Tools
  { id: "base64-encoder", name: "Base64 Encoder", description: "Encode text to Base64 format online. Convert strings to base64 encoding instantly.", category: "Data", keywords: ["base64", "encoder", "encode base64", "base64 encode", "text to base64"], slug: "base64-encoder" },
  { id: "base64-decoder", name: "Base64 Decoder", description: "Decode Base64 encoded strings back to plain text online.", category: "Data", keywords: ["base64", "decoder", "decode base64", "base64 decode", "base64 to text"], slug: "base64-decoder" },
  { id: "url-encoder", name: "URL Encoder", description: "Encode URLs and special characters for use in query strings online.", category: "Data", keywords: ["url", "encoder", "url encode", "percent encoding", "encode url", "urlencode"], slug: "url-encoder" },
  { id: "url-decoder", name: "URL Decoder", description: "Decode URL-encoded strings back to readable text online.", category: "Data", keywords: ["url", "decoder", "url decode", "percent decode", "decode url", "urldecode"], slug: "url-decoder" },
  { id: "number-base-converter", name: "Number Base Converter", description: "Convert numbers between decimal, hexadecimal, binary and octal bases online.", category: "Data", keywords: ["number", "base converter", "decimal", "hexadecimal", "binary", "octal", "number base", "convert binary"], slug: "number-base-converter" },
  { id: "unix-timestamp", name: "Unix Timestamp Converter", description: "Convert Unix timestamps to human-readable dates and vice versa online.", category: "Data", keywords: ["unix", "timestamp", "epoch", "convert timestamp", "unix time", "epoch converter"], slug: "unix-timestamp" },
  { id: "csv-to-json", name: "CSV to JSON Converter", description: "Convert CSV files and data to JSON format online instantly.", category: "Data", keywords: ["csv", "json", "csv to json", "convert csv", "csv converter", "csv json"], slug: "csv-to-json" },
  { id: "json-to-csv", name: "JSON to CSV Converter", description: "Convert JSON data to CSV format online. Export JSON as comma-separated values.", category: "Data", keywords: ["json", "csv", "json to csv", "convert json", "json converter", "export csv"], slug: "json-to-csv" },
  { id: "xml-to-json", name: "XML to JSON Converter", description: "Convert XML data to JSON format online.", category: "Data", keywords: ["xml", "json", "xml to json", "convert xml", "xml converter", "xml json"], slug: "xml-to-json" },
  { id: "fake-api-generator", name: "Fake API Data Generator", description: "Generate fake JSON API data for testing and prototyping online.", category: "Data", keywords: ["fake data", "api", "mock data", "fake api", "test data", "json generator", "dummy data"], slug: "fake-api-generator" },

  // SEO Tools
  { id: "meta-tag-generator", name: "Meta Tag Generator", description: "Generate HTML meta tags for SEO, title, description and keywords online.", category: "SEO", keywords: ["meta tags", "meta tag generator", "seo", "html meta", "meta description", "meta keywords"], slug: "meta-tag-generator" },
  { id: "open-graph-generator", name: "Open Graph Generator", description: "Generate Open Graph meta tags for Facebook, Twitter and social media sharing.", category: "SEO", keywords: ["open graph", "og tags", "social media meta", "og meta tags", "facebook meta tags", "twitter card"], slug: "open-graph-generator" },
  { id: "keyword-density", name: "Keyword Density Checker", description: "Analyze keyword density and frequency in your text content for SEO optimization.", category: "SEO", keywords: ["keyword density", "keyword checker", "seo keywords", "keyword analysis", "keyword frequency"], slug: "keyword-density" },
  { id: "robots-txt", name: "Robots.txt Generator", description: "Generate robots.txt files for your website to control search engine crawlers.", category: "SEO", keywords: ["robots.txt", "robots txt generator", "seo", "crawlers", "disallow", "sitemap robots"], slug: "robots-txt" },
  { id: "sitemap-generator", name: "Sitemap Generator", description: "Generate XML sitemaps for your website to improve search engine indexing.", category: "SEO", keywords: ["sitemap", "xml sitemap", "sitemap generator", "seo sitemap", "google sitemap"], slug: "sitemap-generator" },
  { id: "website-speed", name: "Website Speed Checker", description: "Analyze website loading speed and performance metrics online.", category: "SEO", keywords: ["website speed", "page speed", "performance", "speed test", "website performance", "loading speed"], slug: "website-speed" },
  { id: "broken-link-checker", name: "Broken Link Checker", description: "Scan your website for broken links and 404 errors online.", category: "SEO", keywords: ["broken links", "link checker", "404 checker", "dead links", "link validator", "broken link finder"], slug: "broken-link-checker" },

  // Utility Tools
  { id: "slug-generator", name: "Slug Generator", description: "Convert text to URL-friendly slugs for blog posts and web pages online.", category: "Utility", keywords: ["slug", "url slug", "slug generator", "permalink", "url friendly", "text to slug"], slug: "slug-generator" },
  { id: "word-counter", name: "Word Counter", description: "Count words, characters, sentences and paragraphs in your text online.", category: "Utility", keywords: ["word counter", "character counter", "word count", "text counter", "count words", "word count tool"], slug: "word-counter" },
  { id: "password-generator", name: "Password Generator", description: "Generate strong, secure random passwords online with custom length and options.", category: "Utility", keywords: ["password generator", "random password", "secure password", "strong password", "password maker"], slug: "password-generator" },
  { id: "uuid-generator", name: "UUID Generator", description: "Generate random UUID v4 universally unique identifiers online.", category: "Utility", keywords: ["uuid", "guid", "uuid generator", "generate uuid", "unique id", "random uuid"], slug: "uuid-generator" },
  { id: "text-case-converter", name: "Text Case Converter", description: "Convert text between uppercase, lowercase, title case and more online.", category: "Utility", keywords: ["text case", "case converter", "uppercase", "lowercase", "title case", "text converter"], slug: "text-case-converter" },
  { id: "qr-code", name: "QR Code Generator", description: "Generate QR codes for URLs, text, and data online. Download as PNG.", category: "Utility", keywords: ["qr code", "qr generator", "qr code generator", "create qr", "qr code maker", "barcode"], slug: "qr-code" },
  { id: "password-strength", name: "Password Strength Checker", description: "Check the strength and security of your passwords online.", category: "Utility", keywords: ["password strength", "password checker", "password security", "strong password check", "password analyzer"], slug: "password-strength" },
  { id: "random-number", name: "Random Number Generator", description: "Generate random numbers within a custom range online.", category: "Utility", keywords: ["random number", "number generator", "random", "dice roller", "number randomizer", "generate random number"], slug: "random-number" },
  { id: "hash-generator", name: "Hash Generator", description: "Generate MD5, SHA1, SHA256 and SHA512 hashes from text online.", category: "Utility", keywords: ["hash", "md5", "sha256", "hash generator", "sha1", "sha512", "checksum", "md5 hash"], slug: "hash-generator" },
  { id: "lorem-ipsum", name: "Lorem Ipsum Generator", description: "Generate Lorem Ipsum placeholder text for your designs and mockups online.", category: "Utility", keywords: ["lorem ipsum", "placeholder text", "dummy text", "lorem generator", "filler text", "lipsum"], slug: "lorem-ipsum" },
  { id: "text-diff", name: "Text Diff Checker", description: "Compare two texts and highlight the differences online.", category: "Utility", keywords: ["text diff", "diff checker", "compare text", "text comparison", "find differences", "diff tool"], slug: "text-diff" },
  { id: "markdown-to-html", name: "Markdown to HTML", description: "Convert Markdown text to HTML code online with live preview.", category: "Utility", keywords: ["markdown", "html", "markdown to html", "md to html", "convert markdown", "markdown converter"], slug: "markdown-to-html" },
  { id: "random-token", name: "Random Token Generator", description: "Generate secure random tokens and API keys online.", category: "Utility", keywords: ["token", "api key", "random token", "token generator", "secret key", "generate token"], slug: "random-token" },
];

export const CATEGORIES = ["All", "Code", "CSS", "Data", "SEO", "Utility"] as const;
export type Category = typeof CATEGORIES[number];

export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS.find(t => t.slug === slug);
}
