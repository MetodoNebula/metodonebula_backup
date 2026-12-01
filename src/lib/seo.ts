import { useEffect } from "react";

import { absoluteUrl, siteData } from "./site-data";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  robots?: string;
  canonical?: boolean;
  prevPath?: string;
  nextPath?: string;
  language?: "es" | "en";
  alternates?: Array<{ language: string; path: string }>;
};

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  for (const [name, value] of Object.entries(attrs)) {
    el.setAttribute(name, value);
  }
}

function removeMeta(selector: string) {
  document.head.querySelector(selector)?.remove();
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertOptionalLink(rel: string, href?: string) {
  const el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!href) {
    el?.remove();
    return;
  }
  upsertLink(rel, href);
}

export function usePageMeta({
  title,
  description,
  path,
  type = "website",
  image,
  robots = "index,follow",
  canonical = true,
  prevPath,
  nextPath,
  language = "es",
  alternates = [],
}: MetaInput) {
  useEffect(() => {
    const url = absoluteUrl(path);
    const imageUrl = absoluteUrl(
      image && image !== siteData.site.logo ? image : siteData.site.socialImage,
    );
    document.title = title;
    document.documentElement.lang = language === "en" ? "en-GB" : siteData.site.language;
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: robots });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: url });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: type });
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: imageUrl });
    upsertMeta('meta[property="og:image:width"]', { property: "og:image:width", content: "1200" });
    upsertMeta('meta[property="og:image:height"]', { property: "og:image:height", content: "630" });
    upsertMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: imageUrl });
    upsertOptionalLink("canonical", canonical ? url : undefined);
    upsertOptionalLink("prev", prevPath ? absoluteUrl(prevPath) : undefined);
    upsertOptionalLink("next", nextPath ? absoluteUrl(nextPath) : undefined);
    document.head
      .querySelectorAll('link[rel="alternate"][data-nebula-language]')
      .forEach((el) => el.remove());
    for (const alternate of alternates) {
      const el = document.createElement("link");
      el.rel = "alternate";
      el.hreflang = alternate.language;
      el.href = absoluteUrl(alternate.path);
      el.dataset.nebulaLanguage = alternate.language;
      document.head.appendChild(el);
    }
  }, [
    alternates,
    canonical,
    description,
    image,
    language,
    nextPath,
    path,
    prevPath,
    robots,
    title,
    type,
  ]);
}
