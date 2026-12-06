import fs from "node:fs";
import path from "node:path";
import katex from "katex";

import { loadEditorialPosts, resolvePublicationDate } from "./editorial-content.mjs";
import {
  buildDiagnosisHref,
  inferDiagnosisLevel,
  pathReference,
} from "../src/lib/diagnosis-context.mjs";
import { resolvePostCta } from "../src/lib/post-cta.mjs";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const VISUAL_ASSET_DIR = path.join(ROOT, "assets", "latex");
const PUBLIC_VISUAL_ASSET_DIR = path.join(ROOT, "public", "assets", "latex");
const SITE_DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "src/content/site.json"), "utf8"));
const UNIVERSITY_COVERAGE = JSON.parse(
  fs.readFileSync(path.join(ROOT, "src/content/university-coverage.json"), "utf8"),
);
const SITE_URL = SITE_DATA.site.url;
const PUBLICATION_DATE = resolvePublicationDate();
const EDITORIAL_CATALOG = loadEditorialPosts(ROOT, { publicationDate: PUBLICATION_DATE });
const BLOG_PAGE_SIZE = 12;
const FEATURED_POST_SLUGS = [
  "que-prueba-estadistica-utilizar-guia-test-correcto",
  "como-aprobar-calculo-i-ingenieria-seis-semanas",
  "preparar-selectividad-con-calendario",
  "pau-matematicas-integrales-areas",
];

function syncVisualAssets() {
  if (!fs.existsSync(VISUAL_ASSET_DIR)) return;
  fs.mkdirSync(PUBLIC_VISUAL_ASSET_DIR, { recursive: true });
  for (const file of fs.readdirSync(VISUAL_ASSET_DIR)) {
    if (path.extname(file).toLowerCase() === ".svg") {
      fs.copyFileSync(path.join(VISUAL_ASSET_DIR, file), path.join(PUBLIC_VISUAL_ASSET_DIR, file));
    }
  }
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isFence(line = "") {
  return /^(\`\`\`|~~~)/.test(line.trim());
}

function getFenceLanguage(line = "") {
  return /^(\`\`\`|~~~)\s*([A-Za-z0-9+_.#-]*)/.exec(line.trim())?.[2].toLowerCase() ?? "";
}

function getCodeLabel(language) {
  const labels = {
    c: "C",
    cpp: "C++",
    cxx: "C++",
    matlab: "MATLAB",
    maxima: "Maxima",
    output: "Salida comprobada",
    r: "R",
    sql: "SQL",
    text: "Salida",
  };
  return labels[language] ?? (language ? language.toUpperCase() : "Código");
}

function stripTags(html = "") {
  return html.replace(/<[^>]+>/g, "");
}

function headingId(text = "") {
  return stripTags(text)
    .replace(/[*_`]/g, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function withTrailingSlash(route) {
  if (route === "/") return "/";
  return `${route.replace(/\/+$/, "")}/`;
}

function absoluteUrl(route) {
  if (/^https?:\/\//.test(route)) return route;
  const normalized = route.startsWith("/") ? route : `/${route}`;
  if (/\/[^/?#]+\.[^/?#]+(?:[?#].*)?$/.test(normalized)) {
    return `${SITE_URL}${normalized}`;
  }
  return `${SITE_URL}${withTrailingSlash(normalized) === "/" ? "/" : withTrailingSlash(normalized)}`;
}

function blogCategoryPath(slug) {
  return `/blog/categoria/${slug}/`;
}

function blogPagePath(page) {
  return page <= 1 ? "/blog/" : `/blog/pagina/${page}/`;
}

function blogCategoryPagePath(slug, page) {
  return page <= 1 ? blogCategoryPath(slug) : `/blog/categoria/${slug}/pagina/${page}/`;
}

function totalPages(items, pageSize = BLOG_PAGE_SIZE) {
  return Math.max(1, Math.ceil(items.length / pageSize));
}

function pageItems(items, page, pageSize = BLOG_PAGE_SIZE) {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

function pageNumbers(count) {
  return Array.from({ length: count }, (_, index) => index + 1);
}

function outputFileForRoute(route) {
  const clean = withTrailingSlash(route);
  if (clean === "/") return path.join(DIST, "index.html");
  return path.join(DIST, clean.replace(/^\//, ""), "index.html");
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function readingMinutes(body) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function loadPosts() {
  return EDITORIAL_CATALOG.published
    .map(({ slug, data, body }) => {
      return {
        slug,
        title: data.title ?? slug,
        seoTitle: data.seoTitle ?? "",
        date: data.date ?? "",
        updated: data.updated ?? data.date ?? "",
        description: data.description ?? "",
        tag: data.tag ?? "Blog",
        category: data.category ?? data.tag ?? "Blog",
        image: data.image ?? "/favicon.svg",
        language: data.language === "en" ? "en" : "es",
        translation: data.translation ?? "",
        relatedService: data.relatedService ?? "/contacto/",
        relatedPosts: data.relatedPosts
          ? data.relatedPosts
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
          : [],
        readingMinutes: readingMinutes(body),
        body,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function writeEditorialBuildMetadata(posts) {
  fs.writeFileSync(
    path.join(DIST, "editorial-build.json"),
    `${JSON.stringify(
      {
        timeZone: "Europe/Madrid",
        publicationDate: PUBLICATION_DATE,
        publishedPosts: posts.length,
        scheduledPosts: EDITORIAL_CATALOG.scheduled.length,
      },
      null,
      2,
    )}\n`,
  );
}

function findPost(posts, slug) {
  return posts.find((post) => post.slug === slug);
}

function findService(route) {
  return SITE_DATA.servicePages.find((service) => service.path === route);
}

function findHub(route) {
  return SITE_DATA.commercialHubs.find((hub) => hub.path === route);
}

const INLINE_PATTERN_SOURCE =
  String.raw`(\\\([\s\S]+?\\\))|(\$[^$\n]+\$)|(!\[[^\]]*\]\([^)]+\))|(\[[^\]]+\]\([^)]+\))|` +
  "(`[^`]+`)" +
  String.raw`|(\*\*[^*]+\*\*)|(__[^_]+__)|(\*[^*]+\*)|(_[^_]+_)`;

function renderKatex(tex, displayMode = false) {
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

function displayMathHtml(tex) {
  return `<div role="group" aria-label="Fórmula matemática: ${escapeHtml(tex)}" class="nebula-math my-7 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5 text-center">${renderKatex(tex, true)}</div>`;
}

function isLatexGraph(src) {
  return src.startsWith("/assets/latex/") && src.endsWith(".svg");
}

function imageHtml(src, alt) {
  const safeSrc = escapeHtml(src);
  const safeAlt = escapeHtml(alt);
  const dimensions = imageDimensions(src);
  const sizeAttributes = dimensions
    ? ` width="${dimensions.width}" height="${dimensions.height}"`
    : "";
  if (isLatexGraph(src)) {
    return `<figure data-graph="latex" class="mx-auto my-8 max-w-2xl rounded-2xl border border-white/10 bg-white p-4 shadow-[0_10px_40px_-10px_oklch(0.62_0.22_265/0.35)]"><img src="${safeSrc}" alt="${safeAlt}"${sizeAttributes} loading="lazy" class="mx-auto max-h-[420px] w-full object-contain"><figcaption class="mt-3 text-center text-xs leading-relaxed text-slate-700">${safeAlt}</figcaption></figure>`;
  }
  return `<img src="${safeSrc}" alt="${safeAlt}"${sizeAttributes} loading="lazy" class="my-6 w-full rounded-2xl border border-white/10">`;
}

function imageDimensions(src) {
  if (!src.startsWith("/") || src.startsWith("//")) return undefined;
  const publicPath = path.join(ROOT, "public", src.replace(/^\/+/, ""));
  if (!fs.existsSync(publicPath) || path.extname(publicPath).toLowerCase() !== ".svg") {
    return undefined;
  }
  const svg = fs.readFileSync(publicPath, "utf8");
  const viewBox = /\bviewBox=["']\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)\s*["']/i.exec(svg);
  if (!viewBox) return undefined;
  return {
    width: Math.max(1, Math.round(Number.parseFloat(viewBox[1]))),
    height: Math.max(1, Math.round(Number.parseFloat(viewBox[2]))),
  };
}

function inlineMarkdown(text) {
  const inlinePattern = new RegExp(INLINE_PATTERN_SOURCE, "g");
  const out = [];
  let lastIndex = 0;
  let match;

  while ((match = inlinePattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      out.push(escapeHtml(text.slice(lastIndex, match.index)));
    }
    const token = match[0];

    if (token.startsWith("\\(")) {
      out.push(renderKatex(token.slice(2, -2)));
    } else if (token.startsWith("$")) {
      out.push(renderKatex(token.slice(1, -1)));
    } else if (token.startsWith("![")) {
      const parts = /!\[([^\]]*)\]\(([^)]+)\)/.exec(token);
      out.push(imageHtml(parts[2], parts[1]));
    } else if (token.startsWith("[")) {
      const parts = /\[([^\]]+)\]\(([^)]+)\)/.exec(token);
      out.push(
        `<a class="font-medium text-link underline underline-offset-4 transition-colors hover:text-link" href="${escapeHtml(parts[2])}">${escapeHtml(parts[1])}</a>`,
      );
    } else if (token.startsWith("`")) {
      out.push(
        `<code class="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">${escapeHtml(token.slice(1, -1))}</code>`,
      );
    } else if (token.startsWith("**") || token.startsWith("__")) {
      out.push(`<strong>${inlineMarkdown(token.slice(2, -2))}</strong>`);
    } else {
      out.push(`<em>${inlineMarkdown(token.slice(1, -1))}</em>`);
    }

    lastIndex = inlinePattern.lastIndex;
  }

  if (lastIndex < text.length) out.push(escapeHtml(text.slice(lastIndex)));
  return out.join("");
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    // Accept a display formula after a short lead-in such as "(a)". Without
    // this, the inline parser consumes the first of the two opening dollars.
    const inlineDisplayMath = /^(.*?)\$\$([\s\S]+?)\$\$(.*?)$/.exec(line);
    if (inlineDisplayMath && (inlineDisplayMath[1].trim() || inlineDisplayMath[3].trim())) {
      if (inlineDisplayMath[1].trim())
        out.push(`<p>${inlineMarkdown(inlineDisplayMath[1].trim())}</p>`);
      out.push(displayMathHtml(inlineDisplayMath[2].trim()));
      if (inlineDisplayMath[3].trim())
        out.push(`<p>${inlineMarkdown(inlineDisplayMath[3].trim())}</p>`);
      i++;
      continue;
    }
    if (isFence(line)) {
      const language = getFenceLanguage(line);
      const label = getCodeLabel(language);
      const isOutput = language === "output" || language === "text";
      const code = [];
      i++;
      while (i < lines.length && !isFence(lines[i])) {
        code.push(lines[i]);
        i++;
      }
      i++;
      out.push(
        `<section aria-label="${escapeHtml(label)}" class="my-7 w-full max-w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40"><div class="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase ${isOutput ? "bg-emerald-400/10 text-emerald-200" : "bg-white/[0.035] text-link"}"><span>${escapeHtml(label)}</span><span class="hidden text-[0.65rem] font-medium tracking-[0.08em] text-muted-foreground sm:inline">Desplaza para leer</span></div><pre tabindex="0" class="max-h-[34rem] max-w-full overflow-auto p-5 text-[0.82rem] leading-relaxed focus:outline-none focus:ring-2 focus:ring-action/50 sm:text-sm"><code class="block w-max min-w-full whitespace-pre font-mono text-foreground/90">${escapeHtml(code.join("\n"))}</code></pre></section>`,
      );
      continue;
    }
    if (
      /^\s*\|.+\|\s*$/.test(line) &&
      /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(lines[i + 1] ?? "")
    ) {
      const cells = (value) =>
        value
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((cell) => cell.trim());
      const headers = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|.+\|\s*$/.test(lines[i])) {
        rows.push(cells(lines[i]));
        i++;
      }
      out.push(
        `<div role="region" aria-label="Tabla de datos del artículo" tabindex="0" class="my-7 max-w-full overflow-x-auto rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-action/50"><table class="w-full min-w-[620px] border-collapse text-left text-sm"><thead class="bg-white/[0.07]"><tr>${headers.map((cell) => `<th scope="col" class="border-b border-white/10 px-4 py-3 font-semibold">${inlineMarkdown(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr class="border-b border-white/8 last:border-0">${row.map((cell) => `<td class="px-4 py-3 align-top">${inlineMarkdown(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,
      );
      continue;
    }
    if (line.trim().startsWith("$$") || line.trim().startsWith("\\[")) {
      const opener = line.trim().startsWith("$$") ? "$$" : "\\[";
      const closer = opener === "$$" ? "$$" : "\\]";
      const math = [];
      let current = line.trim().slice(opener.length);
      if (current.endsWith(closer) && current.length > closer.length) {
        math.push(current.slice(0, -closer.length));
        i++;
      } else {
        if (current) math.push(current);
        i++;
        while (i < lines.length) {
          current = lines[i].trim();
          if (current.endsWith(closer)) {
            math.push(current.slice(0, -closer.length));
            i++;
            break;
          }
          math.push(lines[i]);
          i++;
        }
      }
      out.push(displayMathHtml(math.join("\n").trim()));
      continue;
    }
    const image = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/.exec(line.trim());
    if (image) {
      out.push(imageHtml(image[2], image[1]));
      i++;
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      const level = Math.min(6, Math.max(2, heading[1].length));
      out.push(styledHeading(inlineMarkdown(heading[2].trim()), level, "content", "blog"));
      i++;
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(
          `<li class="flex items-start gap-3 text-foreground/85"><span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-action"></span><span>${inlineMarkdown(lines[i].replace(/^\s*[-*]\s+/, ""))}</span></li>`,
        );
        i++;
      }
      out.push(`<ul class="my-5 space-y-2 pl-1">${items.join("")}</ul>`);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(
          `<li class="flex items-start gap-3 text-foreground/85"><span class="font-display text-sm font-semibold text-action">${items.length + 1}.</span><span>${inlineMarkdown(lines[i].replace(/^\s*\d+\.\s+/, ""))}</span></li>`,
        );
        i++;
      }
      out.push(`<ol class="my-5 list-none space-y-2 pl-0">${items.join("")}</ol>`);
      continue;
    }
    if (/^---+$/.test(line.trim())) {
      out.push("<hr>");
      i++;
      continue;
    }
    if (line.trim().startsWith(">")) {
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      out.push(
        `<blockquote class="my-6 border-l-2 border-action/70 bg-white/[0.02] py-2 pr-4 pl-5 text-foreground/80 italic">${inlineMarkdown(quote.join(" "))}</blockquote>`,
      );
      continue;
    }
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^#{1,6}\s+/.test(lines[i]) &&
      !isFence(lines[i]) &&
      !lines[i].trim().startsWith("$$") &&
      !lines[i].trim().startsWith("\\[") &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !(
        /^\s*\|.+\|\s*$/.test(lines[i]) &&
        /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(lines[i + 1] ?? "")
      ) &&
      !lines[i].trim().startsWith(">")
    ) {
      para.push(lines[i]);
      i++;
    }
    out.push(`<p>${inlineMarkdown(para.join(" "))}</p>`);
  }
  return out.join("\n");
}

function splitAfterSecondSection(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const headings = lines
    .map((line, index) => (/^##\s+/.test(line) ? index : -1))
    .filter((index) => index >= 0);
  const splitAt = headings[2];
  if (splitAt === undefined) return [markdown, ""];
  return [lines.slice(0, splitAt).join("\n").trim(), lines.slice(splitAt).join("\n").trim()];
}

function headMarkup({
  title,
  description,
  route,
  type = "website",
  image,
  robots = "index,follow",
  canonical = true,
  jsonLd = [],
  prev,
  next,
  alternates = [],
}) {
  const url = absoluteUrl(route);
  const imageUrl = absoluteUrl(
    image && image !== SITE_DATA.site.logo ? image : SITE_DATA.site.socialImage,
  );
  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<meta name="robots" content="${escapeHtml(robots)}">`,
    canonical ? `<link rel="canonical" href="${escapeHtml(url)}">` : "",
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:type" content="${escapeHtml(type)}">`,
    `<meta property="og:url" content="${escapeHtml(url)}">`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}">`,
    `<link rel="alternate" type="application/rss+xml" title="Método Nebula" href="${escapeHtml(absoluteUrl("/rss.xml"))}">`,
    prev ? `<link rel="prev" href="${escapeHtml(absoluteUrl(prev))}">` : "",
    next ? `<link rel="next" href="${escapeHtml(absoluteUrl(next))}">` : "",
    ...alternates.map(
      (item) =>
        `<link rel="alternate" hreflang="${escapeHtml(item.language)}" href="${escapeHtml(absoluteUrl(item.path))}">`,
    ),
    ...jsonLd.map(
      (item) =>
        `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`,
    ),
  ]
    .filter(Boolean)
    .join("\n    ");
}

function cleanHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name=["']description["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']author["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']robots["'][^>]*>\s*/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<link\s+rel=["']prev["'][^>]*>\s*/gi, "")
    .replace(/<link\s+rel=["']next["'][^>]*>\s*/gi, "")
    .replace(/<link\s+rel=["']alternate["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<script\s+type=["']application\/ld\+json["'][\s\S]*?<\/script>\s*/gi, "");
}

function renderPage(template, page) {
  const html = cleanHead(template)
    .replace(
      /<html\s+lang=["'][^"']+["']/,
      `<html lang="${page.language === "en" ? "en-GB" : "es-ES"}"`,
    )
    .replace("</head>", `    ${headMarkup(page)}\n  </head>`);
  const rootPattern = /<div id="root">[\s\S]*<\/div>\s*(?=<\/body>)/;
  if (!rootPattern.test(html)) {
    throw new Error("Unable to locate #root in Vite template.");
  }
  const withRoot = html.replace(rootPattern, `<div id="root">${page.body}</div>\n  `);
  const outFile =
    page.route === "/404/" ? path.join(DIST, "404.html") : outputFileForRoute(page.route);
  ensureDir(outFile);
  fs.writeFileSync(outFile, withRoot);
}

function shell({
  label,
  h1,
  intro,
  children,
  breadcrumbs = [],
  theme = "nebula",
  h1Class,
  language = "es",
}) {
  const isEnglish = language === "en";
  const isBlog = theme === "blog";
  const titleLineClass = isBlog ? "blog-title-line" : "nebula-title-line";
  const labelClass = "border-spark/35 bg-spark/10 text-spark";
  const resolvedH1Class = h1Class ?? (isBlog ? "text-foreground" : "nebula-gradient-text");
  const crumbLinkClass = "text-link transition-colors hover:text-link";
  const crumbs =
    breadcrumbs === null
      ? ""
      : [
          `<a class="${crumbLinkClass}" href="/">${isEnglish ? "Home" : "Inicio"}</a>`,
          ...breadcrumbs.map((item, index) =>
            index === breadcrumbs.length - 1
              ? `<span>${escapeHtml(item.label)}</span>`
              : `<a class="${crumbLinkClass}" href="${item.href}">${escapeHtml(item.label)}</a>`,
          ),
        ].join(" / ");
  const breadcrumbMarkup =
    breadcrumbs === null
      ? ""
      : `<nav aria-label="${isEnglish ? "Breadcrumbs" : "Migas de pan"}" class="text-sm text-muted-foreground">${crumbs}</nav>`;
  return `
    <main id="contenido" tabindex="-1" class="min-h-screen bg-background text-foreground antialiased">
      <section class="relative overflow-hidden border-b border-white/5 px-6 py-16">
        <div class="nebula-aurora pointer-events-none absolute inset-0 opacity-60"></div>
        <div class="pointer-events-none absolute inset-x-0 bottom-0 h-px ${titleLineClass} opacity-70"></div>
        <div class="relative mx-auto max-w-7xl">
          ${breadcrumbMarkup}
          <p class="mt-8 inline-flex rounded-full border px-3 py-1 text-sm uppercase tracking-[0.18em] ${labelClass}">${escapeHtml(label)}</p>
          <h1 class="mt-5 max-w-4xl font-display text-4xl font-bold ${resolvedH1Class}">${escapeHtml(h1)}</h1>
          <p class="mt-5 max-w-2xl text-lg text-muted-foreground">${escapeHtml(intro)}</p>
        </div>
      </section>
      <section class="px-6 py-14">
        <div class="mx-auto max-w-7xl [&_a]:font-medium [&_a]:text-link [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:text-link">${children}</div>
      </section>
      <footer class="border-t border-white/5 px-6 py-8 text-sm text-muted-foreground">
        <nav class="mx-auto flex max-w-7xl flex-wrap gap-x-5 gap-y-2" aria-label="${isEnglish ? "Secondary navigation" : "Navegación secundaria"}">
          <a class="text-link transition-colors hover:text-link" href="/mapa-del-sitio/">${isEnglish ? "Sitemap" : "Mapa del sitio"}</a>
          <a class="text-link transition-colors hover:text-link" href="/campus/">${isEnglish ? "Virtual campus" : "Campus virtual"}</a>
          ${isEnglish ? "" : '<a class="text-link transition-colors hover:text-link" href="/campus/gcse-ib/">Campus GCSE e IB</a><a class="text-link transition-colors hover:text-link" href="/campus/universidad/">Campus Universidad · consultar asignaturas</a>'}
          <a class="text-link transition-colors hover:text-link" href="/blog/">Blog</a>
          <a class="text-link transition-colors hover:text-link" href="${isEnglish ? "/clases-particulares/gcse-ib/" : "/clases-particulares/matematicas-eso/"}">${isEnglish ? "GCSE and IB tutoring" : "Clases de ESO y Bachillerato"}</a>
          <a class="text-link transition-colors hover:text-link" href="/contacto/">${isEnglish ? "Contact" : "Contacto"}</a>
        </nav>
      </footer>
    </main>
  `;
}

function styledHeading(title, level = 2, variant = "content", theme = "nebula") {
  const tag = `h${level}`;
  const id = level <= 3 ? ` id="${escapeHtml(headingId(title))}"` : "";
  const spacing =
    variant === "card"
      ? ""
      : level <= 2
        ? "mt-12 mb-4 "
        : level === 3
          ? "mt-10 mb-3 "
          : "mt-8 mb-2 ";
  const className =
    theme === "blog"
      ? level <= 2
        ? `${spacing}border-l-2 border-action pl-4 font-display font-semibold nebula-heading-text`
        : level === 3
          ? `${spacing}font-display font-semibold nebula-subheading-text`
          : `${spacing}font-display font-semibold text-muted-foreground`
      : level <= 2
        ? `${spacing}border-l-2 border-action pl-4 font-display font-semibold nebula-heading-text`
        : level === 3
          ? `${spacing}font-display font-semibold nebula-subheading-text`
          : `${spacing}font-display font-semibold text-muted-foreground`;
  return `<${tag}${id} class="${className}">${title}</${tag}>`;
}

function coreSectionHtml(title, text, index) {
  const cleanTitle = title.replace(/^\d+\.\s*/, "");
  return `
    <article class="nebula-card relative overflow-hidden rounded-3xl p-7">
      <span class="absolute inset-x-0 top-0 h-1 nebula-title-line"></span>
      <span class="font-display text-sm font-semibold text-violet-soft">${String(index + 1).padStart(2, "0")}</span>
      ${styledHeading(escapeHtml(cleanTitle), 2, "card")}
      <p class="mt-3 leading-relaxed text-muted-foreground">${escapeHtml(text)}</p>
    </article>
  `;
}

function cardList(items, ordered = false) {
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</${tag}>`;
}

function blogMetaHtml(post, includeCategory = true) {
  const isEnglish = post.language === "en";
  const categoryLabel =
    isEnglish && post.category === "Exámenes internacionales"
      ? "International exams"
      : post.category;
  const category = includeCategory
    ? `<span class="rounded-full border border-spark/40 bg-spark/10 px-3 py-1 font-medium uppercase tracking-[0.18em] text-spark">${escapeHtml(categoryLabel)}</span>`
    : "";
  return `
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      ${category}
      <span>${escapeHtml(post.date)}</span>
      <span>${post.readingMinutes} ${isEnglish ? "min read" : "min de lectura"}</span>
    </div>
  `;
}

function blogCardHtml(post, headingLevel = 2) {
  const tag = `h${headingLevel}`;
  const headingClass = headingLevel === 2 ? "text-xl" : "text-lg";
  return `
    <a href="/blog/${post.slug}/" class="nebula-card group flex h-full flex-col rounded-3xl p-7 transition-transform hover:-translate-y-1">
      ${blogMetaHtml(post)}
      <${tag} class="mt-5 font-display font-semibold leading-snug text-foreground ${headingClass} transition-colors group-hover:text-spark">${escapeHtml(post.title)}</${tag}>
      <p class="mt-3 grow text-sm leading-relaxed text-muted-foreground">${escapeHtml(post.description)}</p>
      <span class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-link">${post.language === "en" ? "Read post" : "Leer entrada"}</span>
    </a>
  `;
}

function postHeadings(body) {
  return Array.from(body.matchAll(/^##\s+(.+)$/gm))
    .slice(0, 8)
    .map((match) => {
      const text = match[1].replace(/\*\*/g, "").trim();
      return { id: headingId(text), text };
    });
}

function tocHtml(post) {
  const headings = postHeadings(post.body);
  if (headings.length < 4) return "";
  return `
    <nav aria-label="${post.language === "en" ? "Article contents" : "Índice del artículo"}" class="mb-10 rounded-3xl border border-white/8 bg-white/[0.02] p-6 text-sm">
      <p class="font-display font-semibold text-foreground">${post.language === "en" ? "Contents" : "Índice"}</p>
      <ol class="mt-4 space-y-2">
        ${headings
          .map(
            (heading) =>
              `<li><a class="break-words text-link underline-offset-4 hover:underline" href="#${escapeHtml(heading.id)}">${inlineMarkdown(heading.text)}</a></li>`,
          )
          .join("")}
      </ol>
    </nav>
  `;
}

function blogCategoryCardHtml(category) {
  return `
    <a href="${blogCategoryPath(category.slug)}" class="rounded-2xl border border-white/8 bg-white/[0.02] p-4 transition-colors hover:border-action/35 hover:bg-action/5">
      <span class="text-sm font-semibold text-link">${escapeHtml(category.name)}</span>
      <span class="mt-1 block text-xs text-muted-foreground">${escapeHtml(category.description)}</span>
    </a>
  `;
}

function paginationHtml(currentPage, total, pathForPage, label = "Paginación del blog") {
  if (total <= 1) return "";
  const links = [];
  if (currentPage > 1) {
    links.push(
      `<a rel="prev" href="${pathForPage(currentPage - 1)}" class="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-white/10 px-3 text-sm font-medium text-link transition-colors hover:border-action/35 hover:bg-action/5">Anterior</a>`,
    );
  }
  for (const page of pageNumbers(total)) {
    links.push(
      page === currentPage
        ? `<span aria-current="page" class="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-action/50 bg-action px-3 text-sm font-semibold text-primary-foreground">${page}</span>`
        : `<a href="${pathForPage(page)}" class="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-white/10 px-3 text-sm font-medium text-link transition-colors hover:border-action/35 hover:bg-action/5">${page}</a>`,
    );
  }
  if (currentPage < total) {
    links.push(
      `<a rel="next" href="${pathForPage(currentPage + 1)}" class="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-white/10 px-3 text-sm font-medium text-link transition-colors hover:border-action/35 hover:bg-action/5">Siguiente</a>`,
    );
  }
  return `<nav class="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="${escapeHtml(label)}">${links.join("")}</nav>`;
}

function homePage() {
  const page = SITE_DATA.corePages.find((item) => item.kind === "home");
  const serviceGroups = [
    {
      title: "ESO y Bachillerato",
      href: "/clases-particulares/",
      text: "Matemáticas y Física y Química por curso, sobre el temario real del instituto.",
      links: [
        "/clases-particulares/matematicas-eso/",
        "/clases-particulares/fisica-quimica-eso/",
        "/clases-particulares/matematicas-bachillerato/",
        "/clases-particulares/fisica-quimica-bachillerato/",
      ],
    },
    {
      title: "Clases particulares",
      href: "/clases-particulares/",
      text: "Matemáticas, Física, Estadística, Química, Economía y Programación con diagnóstico y seguimiento.",
      links: [
        "/clases-particulares/ingenieria/",
        "/clases-particulares/ciencias/",
        "/clases-particulares/economicas/",
        "/clases-particulares/matematicas-universidad/",
        "/clases-particulares/fisica-ingenieria/",
        "/clases-particulares/estadistica-universidad/",
        "/clases-particulares/quimica/",
        "/clases-particulares/economia-ade/",
        "/clases-particulares/programacion-universidad/",
      ],
    },
    {
      title: "Preparación de exámenes",
      href: "/preparacion-examenes/",
      text: "Selectividad, recuperaciones, exámenes universitarios, IB, GCSE, IGCSE y pruebas de acceso.",
      links: ["/clases-particulares/selectividad/", "/clases-particulares/gcse-ib/"],
    },
    {
      title: "Formación IT",
      href: "/formacion-it/",
      text: "Python, SQL, datos, IA, proyectos y entrevistas técnicas como línea independiente.",
      links: ["/clases-particulares/programacion-universidad/"],
    },
  ];
  const serviceHtml = serviceGroups
    .map((group) => {
      const links = group.links
        .map((route) => findService(route))
        .filter(Boolean)
        .map((service) => `<li><a href="${service.path}">${escapeHtml(service.h1)}</a></li>`)
        .join("");
      return `
        <section class="border-t border-white/8 pt-6">
          ${styledHeading(escapeHtml(group.title), 2, "card")}
          <p class="mt-2 text-sm text-muted-foreground">${escapeHtml(group.text)}</p>
          <p class="mt-3"><a href="${group.href}">Ver ${escapeHtml(group.title.toLowerCase())}</a></p>
          <ul class="mt-4 grid gap-2 text-sm sm:grid-cols-2">${links}</ul>
        </section>
      `;
    })
    .join("");
  return {
    ...page,
    route: page.path,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        name: SITE_DATA.site.displayName,
        description: page.description,
        url: SITE_URL,
        logo: absoluteUrl(SITE_DATA.site.logo),
        sameAs: SITE_DATA.site.social,
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_DATA.site.displayName,
        url: SITE_URL,
      },
      {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: `${SITE_DATA.site.displayName} - Enseñanza privada`,
        description: page.description,
        url: SITE_URL,
      },
    ],
    body: shell({
      label: "Clases particulares · Preparación académica",
      h1: page.h1,
      intro: page.intro,
      breadcrumbs: null,
      children: `
        ${styledHeading("Formación y experiencia detrás de cada clase", 2)}
        <p>Graduado en Matemáticas · Máster en Big Data e Inteligencia Artificial · Más de seis años enseñando.</p>
        <p><a href="https://www.tusclasesparticulares.com/profesores/nebula-lambda.htm">Leer opiniones de alumnos</a></p>
        ${styledHeading("Tu objetivo marca el camino. El método permanece.", 2)}
        <div class="space-y-6">${serviceHtml}</div>
        ${styledHeading("Un ejemplo de razonamiento", 2)}
        <p>En un caso de probabilidad condicional, 19 alertas reales y 98 falsas alarmas muestran por qué una alerta implica un 16,2 % de probabilidad de defecto. La tasa inicial importa tanto como la precisión del detector.</p>
        ${styledHeading("El método Nebula", 2)}
        <div class="grid gap-5 md:grid-cols-3">
          <article class="rounded-2xl border border-white/8 p-5"><h3>Diagnóstico inicial</h3><p>Entendemos el punto de partida, el temario y el objetivo.</p></article>
          <article class="rounded-2xl border border-white/8 p-5"><h3>Material y práctica</h3><p>Ejercicios adaptados a cada objetivo.</p></article>
          <article class="rounded-2xl border border-white/8 p-5"><h3>Seguimiento continuo</h3><p>Revisamos el progreso y ajustamos el plan.</p></article>
        </div>
        ${styledHeading("Un campus para seguir practicando.", 2)}
        <p>Rutas de Maths, Physics y Chemistry para GCSE, IGCSE e IB, y recorridos universitarios de Ciencias, Ingeniería, Economía y ADE. <a href="/campus/">Explorar el Campus</a>, <a href="/campus/gcse-ib/">ver GCSE e IB</a> o <a href="/campus/universidad/">consultar asignaturas universitarias</a>.</p>
        ${styledHeading("Siguiente paso", 2)}
        <p><a href="/contacto/">Solicitar diagnóstico</a> · <a href="/clases-particulares/">Explorar los programas</a> · <a href="/metodologia/">Ver el método</a></p>
      `,
    }),
  };
}

function blogIndexPage(posts, pageNumber = 1) {
  const page = SITE_DATA.corePages.find((item) => item.kind === "blog");
  const pages = totalPages(posts);
  const route = blogPagePath(pageNumber);
  const categories =
    pageNumber === 1
      ? SITE_DATA.blogCategories.map((category) => blogCategoryCardHtml(category)).join("")
      : "";
  const featuredCards =
    pageNumber === 1
      ? FEATURED_POST_SLUGS.map((slug) => findPost(posts, slug))
          .filter(Boolean)
          .map((post) => blogCardHtml(post))
          .join("")
      : "";
  const guideCards =
    pageNumber === 1
      ? SITE_DATA.blogCategories
          .map((category) => findPost(posts, category.pillarPost))
          .filter(Boolean)
          .map((post) => blogCardHtml(post, 3))
          .join("")
      : "";
  const postCards = pageItems(posts, pageNumber)
    .map((post) => blogCardHtml(post))
    .join("");
  const title =
    pageNumber === 1
      ? page.title
      : `${page.h1}, página ${pageNumber} | ${SITE_DATA.site.displayName}`;
  const description =
    pageNumber === 1
      ? page.description
      : `Página ${pageNumber} del blog de Método Nebula: guías académicas, problemas resueltos y estrategias de estudio.`;
  return {
    ...page,
    title,
    description,
    route,
    robots: pageNumber > 1 ? "noindex,follow" : "index,follow",
    priority: pageNumber === 1 ? page.priority : "0.5",
    prev: pageNumber > 1 ? blogPagePath(pageNumber - 1) : undefined,
    next: pageNumber < pages ? blogPagePath(pageNumber + 1) : undefined,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: page.h1,
        description,
        url: absoluteUrl(route),
      },
      breadcrumbJsonLd(
        pageNumber === 1
          ? [
              ["Inicio", "/"],
              ["Blog", "/blog/"],
            ]
          : [
              ["Inicio", "/"],
              ["Blog", "/blog/"],
              [`Página ${pageNumber}`, route],
            ],
      ),
    ],
    body: shell({
      label: "Blog",
      h1: page.h1,
      intro:
        pageNumber === 1 ? page.intro : `Página ${pageNumber} de ${pages} del archivo del blog.`,
      theme: "blog",
      h1Class: "nebula-gradient-text",
      breadcrumbs:
        pageNumber === 1
          ? [{ label: "Blog", href: page.path }]
          : [
              { label: "Blog", href: page.path },
              { label: `Página ${pageNumber}`, href: route },
            ],
      children: `
        ${
          pageNumber === 1
            ? `${styledHeading("Contenidos destacados", 2, "content", "blog")}
        <div class="mt-6 grid gap-5 lg:grid-cols-3">${featuredCards}</div>
        ${styledHeading("Guías principales", 2, "content", "blog")}
        <div class="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">${guideCards}</div>
        ${styledHeading("Categorías", 2, "content", "blog")}
        <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">${categories}</div>`
            : ""
        }
        ${styledHeading(pageNumber === 1 ? "Artículos recientes" : `Archivo, página ${pageNumber}`, 2, "content", "blog")}
        <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">${postCards}</div>
        ${paginationHtml(pageNumber, pages, blogPagePath)}
      `,
    }),
  };
}

function blogCategoryPage(category, posts, pageNumber = 1) {
  const categoryPosts = posts.filter((post) => post.category === category.name);
  const pages = totalPages(categoryPosts);
  const route = blogCategoryPagePath(category.slug, pageNumber);
  const pillarPost = findPost(posts, category.pillarPost);
  const relatedService = findService(category.relatedService);
  const clusterIntro =
    pageNumber === 1
      ? `
        <div class="mb-12 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          ${
            pillarPost
              ? `<section>${styledHeading("Guía principal", 2, "content", "blog")}<div class="mt-5">${blogCardHtml(pillarPost)}</div></section>`
              : ""
          }
          ${
            relatedService
              ? `<aside class="rounded-3xl border border-white/8 bg-white/[0.02] p-7">${styledHeading("Apoyo relacionado", 2, "card", "blog")}<p class="mt-3 text-sm leading-relaxed text-muted-foreground">Si esta categoría conecta con una asignatura o examen real, la página de servicio explica el acompañamiento, los contenidos y el siguiente paso.</p><a class="mt-6 inline-flex text-sm font-medium text-link underline-offset-4 hover:underline" href="${relatedService.path}">${escapeHtml(relatedService.h1)}</a></aside>`
              : ""
          }
        </div>
      `
      : "";
  const postCards = pageItems(categoryPosts, pageNumber)
    .map((post) => blogCardHtml(post))
    .join("");
  const title =
    pageNumber === 1
      ? `${category.name}: artículos y guías | ${SITE_DATA.site.displayName}`
      : `${category.name}: artículos y guías, página ${pageNumber} | ${SITE_DATA.site.displayName}`;
  const description =
    pageNumber === 1
      ? `${category.description} Artículos prácticos de Método Nebula para estudiar con más estructura.`
      : `Página ${pageNumber} de la categoría ${category.name}: artículos prácticos de Método Nebula para estudiar con más estructura.`;
  return {
    title,
    description,
    route,
    robots: pageNumber > 1 ? "noindex,follow" : "index,follow",
    priority: pageNumber === 1 ? "0.6" : "0.5",
    prev: pageNumber > 1 ? blogCategoryPagePath(category.slug, pageNumber - 1) : undefined,
    next: pageNumber < pages ? blogCategoryPagePath(category.slug, pageNumber + 1) : undefined,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: title,
        description,
        url: absoluteUrl(route),
        isPartOf: {
          "@type": "Blog",
          name: SITE_DATA.corePages.find((item) => item.kind === "blog").h1,
        },
      },
      breadcrumbJsonLd([
        ["Inicio", "/"],
        ["Blog", "/blog/"],
        [category.name, route],
      ]),
    ],
    body: shell({
      label: "Categoría",
      h1: category.name,
      intro:
        pageNumber === 1
          ? category.description
          : `Página ${pageNumber} de ${pages} de esta categoría.`,
      theme: "blog",
      breadcrumbs: [
        { label: "Blog", href: "/blog/" },
        { label: category.name, href: route },
      ],
      children: categoryPosts.length
        ? `${clusterIntro}${styledHeading(`Artículos de ${escapeHtml(category.name)}`, 2, "content", "blog")}<div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">${postCards}</div>${paginationHtml(pageNumber, pages, (page) => blogCategoryPagePath(category.slug, page), `Paginación de ${category.name}`)}`
        : `<p>Todavía no hay entradas en esta categoría.</p>`,
    }),
  };
}

function postPage(post, posts) {
  const route = `/blog/${post.slug}/`;
  const relatedService = findService(post.relatedService);
  const translation = post.translation ? findPost(posts, post.translation) : undefined;
  const isEnglish = post.language === "en";
  const isInternationalPost =
    post.category.toLowerCase().includes("internacional") ||
    /(^|-)(gcse|igcse|ib)(-|$)/.test(post.slug);
  const cta = resolvePostCta(post);
  const diagnosisHref = buildDiagnosisHref({
    source: "article",
    ref: post.slug,
    level: inferDiagnosisLevel(post.slug, post.category, post.title),
    subject: post.title,
  });
  const [articleLead, articleRemainder] = splitAfterSecondSection(post.body);
  const authorCopy = isEnglish
    ? "Content reviewed by Método Nebula's lead teacher, a Mathematics graduate with a master's background in Big Data and Artificial Intelligence and experience in education and technology."
    : "Contenido revisado por el responsable docente de Método Nebula, graduado en Matemáticas, con formación de máster en Big Data e Inteligencia Artificial y experiencia docente y tecnológica.";
  const category = SITE_DATA.blogCategories.find((item) => item.name === post.category);
  const related = [
    ...post.relatedPosts,
    ...posts.filter((candidate) => candidate.slug !== post.slug).map((candidate) => candidate.slug),
  ]
    .filter((slug, index, arr) => arr.indexOf(slug) === index)
    .slice(0, 3)
    .map((slug) => posts.find((candidate) => candidate.slug === slug))
    .filter(Boolean);
  const relatedHtml = related.map((item) => blogCardHtml(item, 3)).join("");
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    articleSection: post.category,
    keywords: `${post.category}, ${post.tag}`,
    wordCount: post.body.trim().split(/\s+/).filter(Boolean).length,
    author: {
      "@type": "Person",
      name: SITE_DATA.site.author.name,
      jobTitle: SITE_DATA.site.author.jobTitle,
      url: absoluteUrl(SITE_DATA.site.author.path),
      sameAs: SITE_DATA.site.author.profileUrl ? [SITE_DATA.site.author.profileUrl] : undefined,
      knowsAbout: SITE_DATA.site.author.knowsAbout,
    },
    datePublished: post.date,
    dateModified: post.updated,
    mainEntityOfPage: absoluteUrl(route),
    inLanguage: isEnglish ? "en-GB" : "es-ES",
    publisher: {
      "@type": "EducationalOrganization",
      name: SITE_DATA.site.displayName,
      logo: { "@type": "ImageObject", url: absoluteUrl(SITE_DATA.site.logo) },
    },
    image: absoluteUrl(
      post.image && post.image !== SITE_DATA.site.logo ? post.image : SITE_DATA.site.socialImage,
    ),
  };
  return {
    title: post.seoTitle || `${post.title} | ${SITE_DATA.site.displayName}`,
    description: post.description,
    route,
    type: "article",
    image: post.image,
    lastmod: post.updated || post.date,
    language: post.language,
    alternates: translation
      ? [
          { language: post.language, path: route },
          { language: translation.language, path: `/blog/${translation.slug}/` },
          {
            language: "x-default",
            path: isInternationalPost
              ? post.language === "en"
                ? route
                : `/blog/${translation.slug}/`
              : post.language === "es"
                ? route
                : `/blog/${translation.slug}/`,
          },
          ...(post.language === "en"
            ? [{ language: "en-GB", path: route }]
            : translation.language === "en"
              ? [{ language: "en-GB", path: `/blog/${translation.slug}/` }]
              : []),
        ]
      : [],
    jsonLd: [
      blogPosting,
      breadcrumbJsonLd([
        ["Inicio", "/"],
        ["Blog", "/blog/"],
        [post.title, route],
      ]),
    ],
    body: shell({
      language: post.language,
      label: isEnglish ? "International exams" : post.category,
      h1: post.title,
      intro: post.description,
      theme: "blog",
      breadcrumbs: [
        { label: "Blog", href: "/blog/" },
        { label: post.title, href: route },
      ],
      children: `
        ${blogMetaHtml(post, false)}
        ${translation ? `<p class="mt-5"><a class="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm font-medium" hreflang="${translation.language}" href="/blog/${translation.slug}/">${isEnglish ? "Leer en español" : "Read in English"}</a></p>` : ""}
        ${tocHtml(post)}
        <article>${markdownToHtml(articleLead)}</article>
        <aside class="my-10 overflow-hidden rounded-3xl border border-action/25 bg-action/[0.06] p-6 md:p-7">
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-spark">${isEnglish ? "Guided study route" : cta.kind === "campus" ? "Ruta de estudio guiada" : "Clases particulares"}</p>
          <h2 class="mt-2 font-display text-xl font-semibold text-foreground md:text-2xl">${escapeHtml(isEnglish ? "Practise this topic with a structured campus route" : cta.inlineHeading)}</h2>
          <p class="mt-3 text-sm leading-relaxed text-muted-foreground">${escapeHtml(isEnglish ? "Check the available syllabus coverage and combine clear theory, worked examples and graded practice." : cta.inlineDescription)}</p>
          <p class="mt-5"><a class="inline-flex items-center gap-2 rounded-full bg-action px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-action/90" href="${cta.path}">${escapeHtml(isEnglish ? "Explore the campus" : cta.inlineLabel)}</a></p>
        </aside>
        ${articleRemainder ? `<article>${markdownToHtml(articleRemainder)}</article>` : ""}
        <aside aria-label="${isEnglish ? "Article author" : "Autor del artículo"}" class="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-6">
          <p class="text-xs font-medium uppercase tracking-[0.18em] text-spark">${isEnglish ? "Author" : "Autoría"}</p>
          <h2 class="mt-2 font-display text-xl font-semibold">Método Nebula</h2>
          <p class="mt-2 text-sm text-muted-foreground">${authorCopy}</p>
          <p class="mt-4"><a href="/sobre-nebula/">${isEnglish ? "About the method and teacher" : "Conocer el método y el perfil docente"}</a>${SITE_DATA.site.author.profileUrl ? ` · <a href="${escapeHtml(SITE_DATA.site.author.profileUrl)}">${isEnglish ? "View professional profile" : "Ver perfil profesional"}</a>` : ""}</p>
        </aside>
        <section class="mt-14 rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-center">
          <h2 class="font-display text-2xl font-semibold text-foreground">${escapeHtml(isEnglish ? "Would you like to turn this idea into exam marks?" : cta.finalHeading)}</h2>
          <p class="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">${escapeHtml(isEnglish ? "Método Nebula combines structured theory, graded exercises and fully worked exam questions in a study plan adapted to your level and deadline." : cta.finalDescription)}</p>
          <p class="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><a class="inline-flex items-center justify-center gap-2 rounded-full bg-action px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-action/90" href="${cta.path}">${escapeHtml(isEnglish ? "See how the virtual campus works" : cta.finalLabel)}</a>${
            relatedService && relatedService.path !== cta.path
              ? `<a class="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-link transition-colors hover:border-white/30 hover:bg-white/[0.05]" href="${relatedService.path}">${isEnglish ? "View related tutoring" : "Ver clases de la asignatura"}</a>`
              : ""
          }<a class="inline-flex items-center justify-center px-3 py-3 text-sm font-medium text-link underline-offset-4 hover:underline" href="${diagnosisHref}">${isEnglish ? "Request an initial assessment" : "Solicitar diagnóstico"}</a></p>
        </section>
        ${
          category
            ? `<section class="mt-12 border-t border-white/5 pt-8 text-sm text-muted-foreground">${isEnglish ? "This article is part of the" : "Este artículo forma parte del clúster de"} <a href="${blogCategoryPath(category.slug)}">${escapeHtml(isEnglish ? "International exams" : category.name)}</a>.${
                relatedService
                  ? ` ${isEnglish ? "Related support" : "Servicio relacionado"}: <a href="${relatedService.path}">${escapeHtml(relatedService.h1)}</a>.`
                  : ""
              }</section>`
            : ""
        }
        ${relatedHtml ? `${styledHeading(isEnglish ? "Related reading" : "Lecturas relacionadas", 2, "content", "blog")}<div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">${relatedHtml}</div>` : ""}
      `,
    }),
  };
}

function serviceOverviewPage() {
  const page = SITE_DATA.serviceOverview;
  const groups = [
    [
      "Ramas universitarias",
      [
        "/clases-particulares/ingenieria/",
        "/clases-particulares/ciencias/",
        "/clases-particulares/economicas/",
      ],
    ],
    [
      "Clases particulares",
      [
        "/clases-particulares/matematicas-universidad/",
        "/clases-particulares/fisica-ingenieria/",
        "/clases-particulares/estadistica-universidad/",
        "/clases-particulares/quimica/",
        "/clases-particulares/economia-ade/",
      ],
    ],
    [
      "Preparación con fecha",
      ["/clases-particulares/selectividad/", "/clases-particulares/gcse-ib/"],
    ],
    ["Formación tecnológica", ["/clases-particulares/programacion-universidad/"]],
  ];
  const links = groups
    .map(([title, routes]) => {
      const serviceLinks = routes
        .map((route) => findService(route))
        .filter(Boolean)
        .map(
          (service) =>
            `<li><a href="${service.path}">${escapeHtml(service.h1)}</a>: ${escapeHtml(service.description)}</li>`,
        )
        .join("");
      return `${styledHeading(escapeHtml(title), 2)}<ul>${serviceLinks}</ul>`;
    })
    .join("");
  return {
    ...page,
    route: page.path,
    jsonLd: [
      serviceJsonLd(page),
      breadcrumbJsonLd([
        ["Inicio", "/"],
        [page.h1, page.path],
      ]),
    ],
    body: shell({
      label: "Clases desde ESO",
      h1: page.h1,
      intro: page.intro,
      breadcrumbs: [{ label: "Clases desde ESO", href: page.path }],
      children: `<h2>Un mapa para cada objetivo</h2><p>La oferta se separa para que un alumno de asignatura, una preparación con fecha y una ruta tecnológica no compitan por la misma atención.</p>${links}<p><a href="${buildDiagnosisHref({ source: "service", level: "universidad", ref: "universidad", subject: "Preparación universitaria" })}">Solicitar diagnóstico</a></p>`,
    }),
  };
}

function commercialHubPage(page, posts) {
  const entryForPath = (route) => {
    if (route === "/campus/universidad/") {
      return {
        title: "Comprobar asignaturas disponibles en el Campus",
        description:
          "Selecciona universidad, grado y asignatura para confirmar la cobertura actual.",
      };
    }
    const service = findService(route);
    if (service) return { title: service.h1, description: service.description };
    const hub = findHub(route);
    if (hub) return { title: hub.h1, description: hub.description };
    const core = [...SITE_DATA.corePages, SITE_DATA.serviceOverview].find(
      (candidate) => candidate.path === route,
    );
    if (core) return { title: core.h1, description: core.description };
    const post = posts.find((candidate) => `/blog/${candidate.slug}/` === route);
    return post ? { title: post.title, description: post.description } : undefined;
  };
  const sections = page.sections
    .map((section) => {
      const links = section.paths
        .map((route) => [route, entryForPath(route)])
        .filter(([, entry]) => Boolean(entry))
        .map(
          ([route, entry]) =>
            `<li><a href="${route}" class="flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-white/8 px-5 py-4 font-semibold"><span>${escapeHtml(entry.title)}</span><span aria-hidden="true">→</span></a></li>`,
        )
        .join("");
      return `<section class="rounded-3xl border border-white/8 bg-white/[0.02] p-7"><h2>${escapeHtml(section.title)}</h2><p>${escapeHtml(section.description)}</p><ul class="mt-5 space-y-4">${links}</ul></section>`;
    })
    .join("");
  const faq = page.faq
    .map(
      (item) =>
        `<details class="border-t border-white/8 p-5"><summary class="cursor-pointer font-semibold">${escapeHtml(item.q)}</summary><p>${escapeHtml(item.a)}</p></details>`,
    )
    .join("");
  return {
    ...page,
    route: page.path,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: page.h1,
        description: page.description,
        url: absoluteUrl(page.path),
      },
      faqJsonLd(page.faq),
      breadcrumbJsonLd([
        ["Inicio", "/"],
        [page.h1, page.path],
      ]),
    ],
    body: shell({
      label: page.label,
      h1: page.h1,
      intro: page.intro,
      breadcrumbs: [{ label: page.label, href: page.path }],
      children: `<div class="grid gap-6 ${page.sections.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}">${sections}</div><h2>Preguntas frecuentes</h2><div class="rounded-2xl border border-white/8">${faq}</div><p class="mt-8"><a href="${buildDiagnosisHref({ source: "hub", ref: pathReference(page.path), level: inferDiagnosisLevel(page.path, page.label, page.h1), subject: page.label })}">Solicitar diagnóstico inicial</a></p>`,
    }),
  };
}

function academicEvidenceHtml(evidence) {
  if (!evidence) return "";
  const facts = [
    ["Universidad", evidence.university],
    ["Titulación", evidence.degree],
    ["Curso académico", evidence.academicYear],
    ["Créditos", evidence.credits],
    ["Ubicación en el plan", `${evidence.course} · ${evidence.semester}`],
  ]
    .map(
      ([label, value]) =>
        `<div class="rounded-2xl border border-white/8 bg-background/35 p-4"><dt class="text-muted-foreground">${escapeHtml(label)}</dt><dd class="mt-1 font-medium text-foreground">${escapeHtml(value)}</dd></div>`,
    )
    .join("");
  return `
    <section data-academic-evidence="verified" class="rounded-3xl border border-spark/25 bg-spark/[0.05] p-6 md:p-7">
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-spark">Guía docente contrastada</p>
      <h2>Ficha académica oficial</h2>
      <dl class="mt-6 grid gap-4 text-sm sm:grid-cols-2">${facts}</dl>
      <div class="mt-6 border-t border-spark/20 pt-5 text-sm">
        <p class="leading-relaxed text-muted-foreground">${escapeHtml(evidence.disclaimer)}</p>
      </div>
    </section>`;
}

function servicePage(page, posts) {
  const contextualDiagnosisHref = buildDiagnosisHref({
    source: "service",
    ref: pathReference(page.path),
    level: inferDiagnosisLevel(page.path, page.heroLabel, page.h1),
    subject: page.heroLabel ?? page.h1,
  });
  const primaryCtaPath =
    page.ctaPath && page.ctaPath !== "/contacto/" ? page.ctaPath : contextualDiagnosisHref;
  const secondaryCta = page.secondaryCtaLabel
    ? `<a class="ml-4" href="${page.secondaryCtaPath && page.secondaryCtaPath !== "/contacto/" ? page.secondaryCtaPath : contextualDiagnosisHref}">${escapeHtml(page.secondaryCtaLabel)}</a>`
    : "";
  const related = page.relatedPosts
    .map((slug) => posts.find((post) => post.slug === slug))
    .filter(Boolean)
    .map((post) => `<li><a href="/blog/${post.slug}/">${escapeHtml(post.title)}</a></li>`)
    .join("");
  return {
    ...page,
    route: page.path,
    jsonLd: [
      serviceJsonLd(page),
      faqJsonLd(page.faq),
      breadcrumbJsonLd([
        ["Inicio", "/"],
        [page.parentLabel ?? "Clases particulares", page.parentPath ?? "/clases-particulares/"],
        [page.h1, page.path],
      ]),
    ],
    body: shell({
      label: page.heroLabel ?? "Servicio",
      h1: page.h1,
      intro: page.audience,
      breadcrumbs: [
        {
          label: page.parentLabel ?? "Clases particulares",
          href: page.parentPath ?? "/clases-particulares/",
        },
        { label: page.h1, href: page.path },
      ],
      children: `
        ${page.quickAnswer ? `<aside class="rounded-3xl border border-action/25 bg-action/5 p-6"><p class="text-xs font-medium uppercase tracking-[0.18em] text-spark">Respuesta directa</p><p class="mt-3">${escapeHtml(page.quickAnswer)}</p></aside>` : ""}
        ${academicEvidenceHtml(page.academicEvidence)}
        <h2>${escapeHtml(page.problemsHeading ?? "Problemas habituales")}</h2>${cardList(page.problems)}
        <h2>${escapeHtml(page.topicsHeading ?? "Bloques que podemos trabajar")}</h2>${cardList(page.topics)}
        ${page.resources?.length ? `<h2>${escapeHtml(page.resourcesHeading ?? "Materiales y recursos")}</h2>${cardList(page.resources)}` : ""}
        <h2>${escapeHtml(page.methodHeading ?? "Cómo funciona el método")}</h2>${cardList(page.method, true)}
        ${page.modality ? `<h2>${escapeHtml(page.modalityHeading ?? "Modalidad online")}</h2><p>${escapeHtml(page.modality)}</p>` : ""}
        ${page.sessionStructure ? `<h2>${escapeHtml(page.sessionHeading ?? "Cómo se organiza una sesión")}</h2>${cardList(page.sessionStructure, true)}` : ""}
        <h2>Qué diferencia este acompañamiento</h2><p>${escapeHtml(page.differentiator)}</p>
        <h2>Qué debe aportar el alumno</h2><p>${escapeHtml(page.studentInput)}</p>
        <h2>Resultados razonables</h2><p>${escapeHtml(page.reasonableOutcomes)}</p>
        <h2>Perfil docente</h2><p>${escapeHtml(page.profile)}</p>
        <h2>Preguntas frecuentes</h2>${page.faq
          .map(
            (item) =>
              `<details class="border-t border-white/8 p-5"><summary class="cursor-pointer font-semibold">${escapeHtml(item.q)}</summary><p>${escapeHtml(item.a)}</p></details>`,
          )
          .join("")}
        <h2>Lecturas relacionadas</h2><ul>${related}</ul>
        ${
          page.relatedServices?.length
            ? `<h2>Servicios relacionados</h2><ul>${page.relatedServices
                .map((route) => findService(route))
                .filter(Boolean)
                .map(
                  (service) => `<li><a href="${service.path}">${escapeHtml(service.h1)}</a></li>`,
                )
                .join("")}</ul>`
            : ""
        }
        <h2>Siguiente paso</h2><p>${escapeHtml(page.nextStep)}</p>
        <p><a href="${primaryCtaPath}">${escapeHtml(page.ctaLabel ?? "Solicitar diagnóstico")}</a>${secondaryCta}</p>
      `,
    }),
  };
}

function htmlSitemapPage(posts) {
  const mainLinks = [
    ["/", "Inicio"],
    ["/campus/", "Campus virtual"],
    ["/campus/gcse-ib/", "Campus GCSE e IB"],
    ["/campus/universidad/", "Comprobar asignatura universitaria"],
    ...SITE_DATA.commercialHubs.map((hub) => [hub.path, hub.label]),
    [SITE_DATA.serviceOverview.path, "Preparación universitaria"],
    ["/metodologia/", "Metodología"],
    ["/sobre-nebula/", "Sobre Nebula"],
    ["/contacto/", "Contacto"],
  ]
    .map(([href, label]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`)
    .join("");
  const serviceLinks = SITE_DATA.servicePages
    .map((service) => `<li><a href="${service.path}">${escapeHtml(service.h1)}</a></li>`)
    .join("");
  const categoryLinks = SITE_DATA.blogCategories
    .map(
      (category) =>
        `<li><a href="${blogCategoryPath(category.slug)}">${escapeHtml(category.name)}</a></li>`,
    )
    .join("");
  const articleGroups = SITE_DATA.blogCategories
    .map((category) => {
      const links = posts
        .filter((post) => post.category === category.name)
        .map((post) => `<li><a href="/blog/${post.slug}/">${escapeHtml(post.title)}</a></li>`)
        .join("");
      return `<section class="border-t border-white/8 pt-5"><h3 class="font-display text-lg font-semibold text-violet-soft">${escapeHtml(category.name)}</h3><ul class="mt-3 space-y-2 text-sm">${links}</ul></section>`;
    })
    .join("");

  return {
    title: `Mapa del sitio | ${SITE_DATA.site.displayName}`,
    description:
      "Mapa HTML de Método Nebula con enlaces a servicios, categorías del blog y artículos publicados.",
    route: "/mapa-del-sitio/",
    priority: "0.5",
    jsonLd: [
      breadcrumbJsonLd([
        ["Inicio", "/"],
        ["Mapa del sitio", "/mapa-del-sitio/"],
      ]),
    ],
    body: shell({
      label: "Índice",
      h1: "Mapa del sitio",
      intro:
        "Todas las páginas principales de Método Nebula organizadas para encontrar servicios, categorías y artículos.",
      breadcrumbs: [{ label: "Mapa del sitio", href: "/mapa-del-sitio/" }],
      children: `
        <div class="grid gap-8 lg:grid-cols-3">
          <section class="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
            ${styledHeading("Páginas principales", 2, "card")}
            <ul class="mt-5 space-y-3 text-sm">${mainLinks}</ul>
          </section>
          <section class="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
            ${styledHeading("Servicios", 2, "card")}
            <ul class="mt-5 space-y-3 text-sm">${serviceLinks}</ul>
          </section>
          <section class="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
            ${styledHeading("Categorías", 2, "card")}
            <ul class="mt-5 space-y-3 text-sm"><li><a href="/blog/">Blog</a></li>${categoryLinks}</ul>
          </section>
        </div>
        <section class="mt-8 rounded-3xl border border-white/8 bg-white/[0.02] p-6">
          ${styledHeading("Artículos por categoría", 2, "card")}
          <div class="mt-6 grid gap-6 lg:grid-cols-2">${articleGroups}</div>
        </section>
      `,
    }),
  };
}

function corePage(kind) {
  const page = SITE_DATA.corePages.find((item) => item.kind === kind);
  const sectionMap = {
    about: [
      [
        "Quién soy",
        "Método Nebula es un proyecto de mentoría académica y profesional. El trabajo está en la intersección entre la matemática, la ciencia, la programación y la forma en que una persona aprende cuando tiene una fecha, un examen o una decisión importante delante.",
      ],
      [
        "Cómo entiendo la enseñanza",
        "Enseñar no es resolver por el alumno. Es ayudarle a ver el mapa: qué pregunta plantea el problema, qué herramientas sirven, por qué aparece cada paso y cómo comprobar si el resultado tiene sentido.",
      ],
      [
        "Formación y experiencia",
        "Graduado en Matemáticas, máster en Big Data e Inteligencia Artificial, experiencia profesional en tecnología y más de 6 años dando clases a alumnos desde ESO y Bachillerato hasta Universidad, exámenes internacionales y perfiles técnicos.",
      ],
    ],
    method: [
      [
        "Diagnóstico",
        "Antes de proponer clases se revisan nivel, asignatura, fecha, temario, materiales y tipo de examen. El objetivo es detectar el cuello de botella real.",
      ],
      [
        "Plan",
        "El trabajo se ordena en bloques semanales. Cada bloque tiene una prioridad, una práctica y una evidencia de progreso.",
      ],
      [
        "Clase y material",
        "La sesión combina explicación, resolución guiada y práctica. El material se adapta al objetivo, evitando recursos genéricos sin conexión con el examen.",
      ],
      [
        "Seguimiento",
        "El plan se revisa cuando aparecen errores repetidos, retrasos o cambios de calendario. La personalización ocurre durante todo el proceso.",
      ],
      [
        "Qué debe aportar el alumno",
        "Temario, fechas, materiales de clase y ejemplos de errores recientes permiten priorizar la base que conviene reforzar y los problemas que deben entrenarse primero.",
      ],
      [
        "Cómo medimos el progreso",
        "Se observa si el alumno puede explicar el procedimiento, elegir un método sin copiar una solución modelo y detectar sus propios errores antes de una evaluación.",
      ],
    ],
    contact: [
      ["WhatsApp", SITE_DATA.site.contact.whatsapp],
      ["Correo electrónico", SITE_DATA.site.contact.email],
      [
        "Primer diagnóstico",
        "Revisamos objetivo, punto de partida y calendario antes de proponer un plan de trabajo.",
      ],
    ],
  };
  const sections = sectionMap[kind]
    .map(([title, text], index) => coreSectionHtml(title, text, index))
    .join("");
  const contactContent = `
    <div class="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <section class="nebula-card rounded-3xl p-6 md:p-8">
        <h2>Prepara tu consulta</h2>
        <p>Indica nivel, asignatura, objetivo y fecha. Al abrir la página desde un servicio, un artículo o el Campus, el contexto académico conocido aparecerá ya seleccionado.</p>
        <ul class="mt-6 grid gap-3 sm:grid-cols-2">
          <li>Nivel académico</li><li>Asignatura o tema</li><li>Objetivo o convocatoria</li><li>Fecha prevista</li>
        </ul>
        <p class="mt-6">Los datos que completes permanecen en tu navegador hasta que copies el mensaje. No se envían automáticamente.</p>
      </section>
      <aside class="rounded-3xl border border-spark/25 bg-spark/[0.05] p-6 md:p-8">
        <h2>Opciones de contacto</h2>
        <dl class="mt-6 space-y-4">
          <div><dt class="font-semibold">WhatsApp</dt><dd>${escapeHtml(SITE_DATA.site.contact.whatsapp)}</dd></div>
          <div><dt class="font-semibold">Correo electrónico</dt><dd>${escapeHtml(SITE_DATA.site.contact.email)}</dd></div>
        </dl>
        <p class="mt-6">No incluyas contraseñas, documentación personal ni datos sensibles en el primer mensaje.</p>
      </aside>
    </div>`;
  const jsonLd = [
    ...(kind === "about"
      ? [
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: page.h1,
            description: page.description,
            about: {
              "@type": "EducationalOrganization",
              name: SITE_DATA.site.displayName,
              knowsAbout: SITE_DATA.site.author.knowsAbout,
            },
            url: absoluteUrl(page.path),
          },
        ]
      : []),
    breadcrumbJsonLd([
      ["Inicio", "/"],
      [page.h1, page.path],
    ]),
  ];
  return {
    ...page,
    route: page.path,
    jsonLd,
    body: shell({
      label: page.kind,
      h1: page.h1,
      intro: page.intro,
      breadcrumbs: [{ label: page.h1, href: page.path }],
      children:
        kind === "contact"
          ? contactContent
          : `<div class="grid gap-5 md:grid-cols-2">${sections}</div>`,
    }),
  };
}

function campusPage() {
  const page = SITE_DATA.corePages.find((item) => item.kind === "campus");
  const phone = SITE_DATA.site.contact.whatsapp;
  const instagram = SITE_DATA.site.contact.instagram;
  const subjectCards = [
    [
      "Matemáticas",
      "Álgebra, funciones, cálculo, geometría, probabilidad y procedimientos de examen.",
    ],
    [
      "Física",
      "Modelos, unidades, diagramas y problemas de mecánica, energía, campos, ondas e Ingeniería.",
    ],
    [
      "Química",
      "Estructura, formulación, estequiometría, equilibrio, ácido-base, cinética y problemas razonados.",
    ],
  ]
    .map(
      ([title, text]) =>
        '<article class="nebula-card rounded-3xl p-7"><h3 class="font-display text-2xl font-semibold nebula-heading-text">' +
        escapeHtml(title) +
        '</h3><p class="mt-3 text-sm leading-relaxed text-muted-foreground">' +
        escapeHtml(text) +
        "</p></article>",
    )
    .join("");
  const levelCards = [
    ["ESO", "Construye base, corrige lagunas y aprende a razonar antes de memorizar."],
    ["Bachillerato", "Conecta teoría, problemas tipo y preparación de exámenes."],
    [
      "Universidad",
      "Rutas para Ciencias, Ingeniería, Economía y ADE: Cálculo, Álgebra, Física, Química y Estadística con método.",
    ],
    ["GCSE e IB", "Materiales y práctica de examen adaptados al programa y nivel."],
  ]
    .map(
      ([title, text], index) =>
        '<article class="rounded-3xl border border-white/8 bg-white/[0.02] p-6"><span class="font-display text-sm font-semibold text-spark">' +
        String(index + 1).padStart(2, "0") +
        '</span><h3 class="mt-3 font-display text-xl font-semibold">' +
        escapeHtml(title) +
        '</h3><p class="mt-3 text-sm leading-relaxed text-muted-foreground">' +
        escapeHtml(text) +
        "</p></article>",
    )
    .join("");
  const contactButtons =
    '<p class="mt-7 flex flex-wrap gap-3"><a class="rounded-full bg-action px-6 py-3 text-sm font-semibold text-primary-foreground no-underline" href="tel:+34684731762">Llamar al ' +
    escapeHtml(phone) +
    '</a><a class="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold no-underline" href="' +
    escapeHtml(instagram) +
    '" target="_blank" rel="noopener noreferrer">Escribir por Instagram</a></p>';
  const campusEntryButtons =
    '<p class="mt-7 flex flex-wrap gap-3"><a class="rounded-full bg-action px-6 py-3 text-sm font-semibold text-primary-foreground no-underline" href="/campus/gcse-ib/">Ver rutas GCSE e IB</a><a class="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold no-underline" href="/campus/universidad/">Consultar asignaturas universitarias</a></p>';
  const children = [
    '<div class="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]"><section><h2>Una ruta clara para avanzar</h2><p>Teoría esencial, ejemplos resueltos y práctica graduada. Elige tu etapa.</p>',
    campusEntryButtons,
    '</section><aside class="nebula-card rounded-3xl p-7"><p class="text-xs font-semibold uppercase tracking-[0.18em] text-spark">El enfoque</p><ul class="mt-6 space-y-4"><li>Conceptos esenciales</li><li>Ejemplos resueltos</li><li>Práctica graduada</li><li>Revisión de errores</li></ul></aside></div>',
    '<h2>Tres áreas, una forma de estudiar</h2><div class="grid gap-5 md:grid-cols-3">',
    subjectCards,
    '</div><h2>Contenido adaptado a tu etapa</h2><div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">',
    levelCards,
    '</div><section class="mt-14 rounded-3xl border border-spark/25 bg-spark/5 p-8 text-center"><p class="text-xs font-semibold uppercase tracking-[0.18em] text-spark">Orientación</p><h2 class="mt-4">¿No sabes qué ruta elegir?</h2><p>Cuéntanos qué estudias y la fecha de tu próximo examen.</p>',
    contactButtons,
    "</section>",
  ].join("");
  return {
    ...page,
    route: page.path,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: page.h1,
        description: page.description,
        provider: { "@type": "EducationalOrganization", name: SITE_DATA.site.displayName },
        url: absoluteUrl(page.path),
        inLanguage: "es",
      },
      breadcrumbJsonLd([
        ["Inicio", "/"],
        ["Campus", page.path],
      ]),
    ],
    body: shell({
      label: "Campus virtual",
      h1: page.h1,
      intro: page.intro,
      breadcrumbs: [{ label: "Campus", href: page.path }],
      children,
    }),
  };
}

function universityCoveragePage() {
  const catalog = UNIVERSITY_COVERAGE.map((university) => ({
    universidad: university.universidad,
    carreras: university.carreras
      .map((degree) => ({
        nombre: degree.nombre,
        asignaturas: degree.asignaturas.filter(
          (subject) => subject.asignatura && !/^GD_[A-Z]_\d+/.test(subject.asignatura),
        ),
      }))
      .filter((degree) => degree.asignaturas.length),
  }))
    .filter((university) => university.carreras.length)
    .sort((a, b) => a.universidad.localeCompare(b.universidad, "es"));
  const subjectCount = catalog.reduce(
    (count, university) =>
      count + university.carreras.reduce((total, degree) => total + degree.asignaturas.length, 0),
    0,
  );
  const payload = JSON.stringify(catalog).replace(/</g, "\\u003c");
  return {
    route: "/campus/universidad/",
    title: "Comprueba tu asignatura universitaria | Campus Método Nebula",
    description:
      "Busca tu universidad, grado y asignatura para comprobar si está cubierta por el Campus universitario de Método Nebula.",
    h1: "Comprueba si tu asignatura está cubierta",
    intro:
      "Busca por universidad, grado o asignatura. El catálogo reúne las materias universitarias disponibles en el Campus de Ciencias, Ingeniería, Economía y ADE.",
    priority: "0.8",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Comprobar asignatura universitaria",
        description:
          "Buscador de cobertura del Campus universitario de Método Nebula por universidad, grado y asignatura.",
        url: absoluteUrl("/campus/universidad/"),
        inLanguage: "es",
      },
      breadcrumbJsonLd([
        ["Inicio", "/"],
        ["Campus", "/campus/"],
        ["Universidad", "/campus/universidad/"],
      ]),
    ],
    body: shell({
      label: "Campus universitario",
      h1: "Comprueba si tu asignatura está cubierta",
      intro:
        "Busca por universidad, grado o asignatura. El catálogo reúne las materias universitarias disponibles en el Campus de Ciencias, Ingeniería, Economía y ADE.",
      breadcrumbs: [
        { label: "Campus", href: "/campus/" },
        { label: "Universidad", href: "/campus/universidad/" },
      ],
      children: `
        <section class="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div class="nebula-card rounded-3xl p-6 md:p-8">
            <h2>Encuentra tu asignatura</h2>
            <p>Consulta ${subjectCount} asignaturas catalogadas de ${catalog.length} universidades. Selecciona universidad y grado, o busca directamente por materia.</p>
            <div class="mt-7 grid gap-4 md:grid-cols-2">
              <label class="text-sm font-medium">Universidad<select id="coverage-university" class="nebula-select mt-2 w-full rounded-xl border border-white/15 bg-background px-3 py-3 text-sm text-foreground"><option value="">Selecciona una universidad</option></select></label>
              <label class="text-sm font-medium">Grado<select id="coverage-degree" disabled class="nebula-select mt-2 w-full rounded-xl border border-white/15 bg-background px-3 py-3 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-50"><option value="">Elige antes universidad</option></select></label>
            </div>
            <label class="mt-4 block text-sm font-medium">Asignatura<input id="coverage-query" type="search" placeholder="Ej.: Cálculo, Estadística, Microeconomía…" aria-controls="coverage-results" aria-describedby="coverage-announcement" aria-expanded="false" class="mt-2 w-full rounded-xl border border-white/15 bg-background px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground"></label>
            <p id="coverage-announcement" class="sr-only" role="status" aria-live="polite" aria-atomic="true">Escribe al menos dos letras para buscar una asignatura.</p>
            <div id="coverage-results" class="mt-6" aria-live="polite"><p class="text-sm text-muted-foreground">Escribe al menos dos letras de la asignatura para buscar.</p></div>
          </div>
          <aside id="coverage-status" class="rounded-3xl border border-spark/25 bg-spark/[0.06] p-6 md:p-8">
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-spark">Campus universitario</p><h2 class="mt-4">Tu búsqueda, en un clic</h2><p class="mt-3 text-sm text-muted-foreground">Al elegir una asignatura verás si figura en la cobertura actual del Campus y sus datos de referencia.</p>
            <div class="mt-8 border-t border-spark/20 pt-6"><p class="text-sm text-muted-foreground">¿No aparece tu asignatura o tienes dudas sobre el encaje? Indica grado, materia y convocatoria para revisarlo contigo.</p><p class="mt-5"><a class="inline-flex rounded-full bg-action px-6 py-3 text-sm font-semibold text-primary-foreground no-underline" href="${escapeHtml(buildDiagnosisHref({ source: "campus", level: "universidad" }))}">Solicitar revisión</a></p></div>
          </aside>
        </section>
        <section class="mt-16"><h2>Explora el apoyo por rama universitaria</h2><p>Cada hub reúne asignaturas, problemas habituales y recursos relacionados para valorar el encaje antes de solicitar un diagnóstico.</p><div class="mt-7 grid gap-5 md:grid-cols-3"><a class="rounded-3xl border border-white/10 bg-white/[0.02] p-6" href="/clases-particulares/ingenieria/"><h3>Ingeniería</h3><p>Cálculo, Álgebra, Física, EDO, métodos numéricos y programación científica.</p></a><a class="rounded-3xl border border-white/10 bg-white/[0.02] p-6" href="/clases-particulares/ciencias/"><h3>Ciencias</h3><p>Física, Matemáticas, Química y materias cuantitativas de Biología, Bioquímica y Biotecnología.</p></a><a class="rounded-3xl border border-white/10 bg-white/[0.02] p-6" href="/clases-particulares/economicas/"><h3>Económicas</h3><p>ADE, Economía, Finanzas, Estadística, Econometría, Contabilidad y Microeconomía.</p></a></div></section>
        <script>(() => {
          const catalog = ${payload}; const universitySelect = document.getElementById("coverage-university"); const degreeSelect = document.getElementById("coverage-degree"); const queryInput = document.getElementById("coverage-query"); const results = document.getElementById("coverage-results"); const status = document.getElementById("coverage-status"); const announcement = document.getElementById("coverage-announcement"); const uaAerospaceDetails = { "33802": "/clases-particulares/fundamentos-fisicos-ingenieria-aeroespacial-ua/", "33803": "/clases-particulares/fundamentos-matematicos-ingenieria-aeroespacial-ua/", "33804": "/clases-particulares/fundamentos-matematicos-2-ingenieria-aeroespacial-ua/" }; const uaAdeDetails = { "22000": "/clases-particulares/matematicas-1-ade-ua/" };
          const normalise = (value) => String(value).normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase(); const escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;"); const diagnosisUrl = (subject) => { const params = new URLSearchParams({ source: "campus", level: "universidad", subject: subject.asignatura, degree: subject.degree, university: subject.university }); return "/contacto/?" + params.toString(); };
          universitySelect.insertAdjacentHTML("beforeend", catalog.map((item) => '<option value="' + escapeHtml(item.universidad) + '">' + escapeHtml(item.universidad) + "</option>").join(""));
          const currentUniversity = () => catalog.find((item) => item.universidad === universitySelect.value); const currentDegree = () => { const university = currentUniversity(); return university && university.carreras.find((item) => item.nombre === degreeSelect.value); };
          const subjectPool = () => { const university = currentUniversity(); const degree = currentDegree(); if (university && degree) return degree.asignaturas.map((subject) => ({ ...subject, university: university.universidad, degree: degree.nombre })); return catalog.flatMap((item) => item.carreras.flatMap((degree) => degree.asignaturas.map((subject) => ({ ...subject, university: item.universidad, degree: degree.nombre })))); };
          function showStatus(subject) { const detailPath = subject.university === "Universidad de Alicante" ? (subject.degree === "Grado en Ingeniería Aeroespacial" ? uaAerospaceDetails[subject.codigo] : subject.degree === "Grado en Administración y Dirección de Empresas" ? uaAdeDetails[subject.codigo] : "") : ""; announcement.textContent = 'Asignatura seleccionada: ' + subject.asignatura + ', ' + subject.degree + ', ' + subject.university + '.'; status.innerHTML = '<p class="text-xs font-semibold uppercase tracking-[0.18em] text-spark">Asignatura cubierta</p><h2 class="mt-4">' + escapeHtml(subject.asignatura) + '</h2><p class="mt-3 text-sm text-muted-foreground">Esta asignatura figura en el catálogo actual del Campus universitario.</p><dl class="mt-6 space-y-3 text-sm"><div><dt class="text-muted-foreground">Universidad</dt><dd class="mt-1 font-medium">' + escapeHtml(subject.university) + '</dd></div><div><dt class="text-muted-foreground">Grado</dt><dd class="mt-1 font-medium">' + escapeHtml(subject.degree) + '</dd></div>' + (subject.ects ? '<div><dt class="text-muted-foreground">Créditos</dt><dd class="mt-1 font-medium">' + escapeHtml(subject.ects) + ' ECTS</dd></div>' : '') + '</dl>' + (detailPath ? '<p class="mt-6"><a class="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-spark/35 px-5 py-3 text-center text-sm font-semibold" href="' + detailPath + '">Ver preparación específica</a></p>' : '') + '<div class="mt-8 border-t border-spark/20 pt-6"><p class="text-sm text-muted-foreground">¿Necesitas confirmar el encaje o revisar el plan de estudio?</p><p class="mt-5"><a class="inline-flex rounded-full bg-action px-6 py-3 text-sm font-semibold text-primary-foreground no-underline" href="' + escapeHtml(diagnosisUrl(subject)) + '">Solicitar revisión</a></p></div>'; }
          function renderResults() { const term = normalise(queryInput.value).trim(); const degree = currentDegree(); if (term.length < 2) { queryInput.setAttribute("aria-expanded", "false"); announcement.textContent = 'Escribe al menos dos letras para buscar una asignatura.'; results.innerHTML = '<p class="text-sm text-muted-foreground">' + (degree ? 'Ahora escribe al menos dos letras de la asignatura.' : 'Escribe al menos dos letras de la asignatura para buscar.') + '</p>'; return; } const matches = subjectPool().filter((subject) => normalise(subject.asignatura).includes(term)).slice(0, 8); queryInput.setAttribute("aria-expanded", String(matches.length > 0)); announcement.textContent = matches.length ? matches.length + ' coincidencias disponibles.' : 'No hay coincidencias con los filtros actuales.'; if (!matches.length) { results.innerHTML = '<p class="text-sm text-muted-foreground">No hay coincidencias en el catálogo con esos filtros.</p>'; return; } results.innerHTML = '<div class="max-h-80 overflow-y-auto rounded-2xl border border-white/8"><ul class="divide-y divide-white/8" aria-label="Asignaturas encontradas">' + matches.map((subject, index) => '<li><button type="button" data-index="' + index + '" class="w-full px-4 py-4 text-left transition-colors hover:bg-spark/10 focus-visible:bg-spark/10 focus-visible:outline-offset-[-3px]"><span class="block font-medium text-foreground">' + escapeHtml(subject.asignatura) + '</span><span class="mt-1 block text-xs text-muted-foreground">' + escapeHtml(subject.degree) + ' · ' + escapeHtml(subject.university) + '</span></button></li>').join("") + '</ul></div>'; results.querySelectorAll("button[data-index]").forEach((button) => button.addEventListener("click", () => { const subject = matches[Number(button.dataset.index)]; queryInput.value = subject.asignatura; showStatus(subject); })); }
          universitySelect.addEventListener("change", () => { const university = currentUniversity(); degreeSelect.disabled = !university; degreeSelect.innerHTML = '<option value="">' + (university ? 'Selecciona un grado' : 'Elige antes universidad') + '</option>' + (university ? university.carreras.map((degree) => '<option value="' + escapeHtml(degree.nombre) + '">' + escapeHtml(degree.nombre) + '</option>').join("") : ""); renderResults(); }); degreeSelect.addEventListener("change", renderResults); queryInput.addEventListener("input", renderResults);
        })();</script>
      `,
    }),
  };
}

function notFoundPage() {
  return {
    title: "Página no encontrada | Método Nebula",
    description:
      "La página solicitada no existe. Vuelve al inicio, consulta el blog o contacta con Método Nebula.",
    route: "/404/",
    robots: "noindex,follow",
    canonical: false,
    body: shell({
      label: "404",
      h1: "Página no encontrada",
      intro:
        "El enlace puede haber cambiado. Puedes volver al inicio o elegir una de las áreas principales de Método Nebula.",
      children: `
        <ul>
          <li><a href="/">Inicio</a></li>
          <li><a href="/clases-particulares/">Clases particulares</a></li>
          <li><a href="/preparacion-examenes/">Preparación de exámenes</a></li>
          <li><a href="/formacion-it/">Formación IT</a></li>
          <li><a href="/blog/">Blog</a></li>
          <li><a href="/contacto/">Contacto</a></li>
        </ul>
      `,
    }),
  };
}

function serviceJsonLd(page) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.description,
    provider: { "@type": "EducationalOrganization", name: SITE_DATA.site.displayName },
    areaServed: "España",
    url: absoluteUrl(page.path),
  };
}

function faqJsonLd(faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, route], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(route),
    })),
  };
}

function writeSitemap(pages) {
  const urls = pages
    .filter((page) => page.robots !== "noindex,follow")
    .map((page) => {
      const lastmod = page.lastmod ? `\n    <lastmod>${page.lastmod}</lastmod>` : "";
      const priority = page.priority ? `\n    <priority>${page.priority}</priority>` : "";
      return `  <url>\n    <loc>${absoluteUrl(page.route)}</loc>${lastmod}${priority}\n  </url>`;
    })
    .join("\n");
  fs.writeFileSync(
    path.join(DIST, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
}

function writeRobots() {
  fs.writeFileSync(
    path.join(DIST, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  );
}

function writeRss(posts) {
  const items = posts
    .map(
      (post) => `
    <item>
      <title>${escapeHtml(post.title)}</title>
      <link>${absoluteUrl(`/blog/${post.slug}/`)}</link>
      <guid>${absoluteUrl(`/blog/${post.slug}/`)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeHtml(post.description)}</description>
    </item>`,
    )
    .join("");
  fs.writeFileSync(
    path.join(DIST, "rss.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Blog de Método Nebula</title><link>${SITE_URL}/blog/</link><description>Guías académicas y de carrera de Método Nebula.</description>${items}\n</channel></rss>\n`,
  );
}

function copyStaticFiles() {
  syncVisualAssets();
  if (fs.existsSync(PUBLIC_VISUAL_ASSET_DIR)) {
    fs.cpSync(PUBLIC_VISUAL_ASSET_DIR, path.join(DIST, "assets", "latex"), {
      recursive: true,
    });
  }
  fs.writeFileSync(path.join(DIST, "CNAME"), "metodonebula.es\n");
  fs.writeFileSync(path.join(DIST, ".nojekyll"), "");
}

function writeOutputManifest() {
  const files = [];
  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const filePath = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(filePath);
      else files.push(path.relative(DIST, filePath).replace(/\\/g, "/"));
    }
  };
  visit(DIST);
  files.push(".static-output-manifest");
  fs.writeFileSync(
    path.join(DIST, ".static-output-manifest"),
    `${[...new Set(files)].sort().join("\n")}\n`,
  );
}

const templatePath = path.join(DIST, "index.html");
if (!fs.existsSync(templatePath)) {
  throw new Error("Run vite build before generate-static-site.");
}
const template = fs.readFileSync(templatePath, "utf8");
const posts = loadPosts();
const blogPages = pageNumbers(totalPages(posts)).map((page) => blogIndexPage(posts, page));
const categoryPages = SITE_DATA.blogCategories.flatMap((category) => {
  const categoryPosts = posts.filter((post) => post.category === category.name);
  return pageNumbers(totalPages(categoryPosts)).map((page) =>
    blogCategoryPage(category, posts, page),
  );
});
const pages = [
  homePage(),
  ...blogPages,
  ...categoryPages,
  ...posts.map((post) => postPage(post, posts)),
  ...SITE_DATA.commercialHubs.map((page) => commercialHubPage(page, posts)),
  serviceOverviewPage(),
  ...SITE_DATA.servicePages.map((page) => servicePage(page, posts)),
  campusPage(),
  universityCoveragePage(),
  htmlSitemapPage(posts),
  corePage("about"),
  corePage("method"),
  corePage("contact"),
  notFoundPage(),
];

for (const page of pages) {
  renderPage(template, page);
}
writeSitemap(pages);
writeRobots();
writeRss(posts);
copyStaticFiles();
writeEditorialBuildMetadata(posts);
writeOutputManifest();

console.log(
  `Generated ${pages.length} static pages with ${posts.length} published posts and ${EDITORIAL_CATALOG.scheduled.length} scheduled posts excluded (cutoff ${PUBLICATION_DATE}, Europe/Madrid).`,
);
