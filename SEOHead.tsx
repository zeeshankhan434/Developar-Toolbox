import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords: string[];
  canonicalSlug?: string;
}

export function SEOHead({ title, description, keywords, canonicalSlug }: SEOHeadProps) {
  const siteName = "DevToolbox Hub";
  const fullTitle = `${title} | ${siteName}`;
  const baseUrl = "https://devtoolboxhub.com";
  const canonical = canonicalSlug ? `${baseUrl}/tool/${canonicalSlug}` : baseUrl;

  useEffect(() => {
    document.title = fullTitle;
    
    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    
    const setLink = (rel: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    setMeta("description", description);
    setMeta("keywords", keywords.join(", "));
    setMeta("robots", "index, follow");
    setMeta("author", siteName);

    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("og:url", canonical, true);
    setMeta("og:site_name", siteName, true);

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);

    setLink("canonical", canonical);
  }, [fullTitle, description, keywords, canonical]);

  return null;
}
