import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

import { isIsoDate, loadEditorialPosts } from "./editorial-content.mjs";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const SITE_DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "src/content/site.json"), "utf8"));
const SITE_URL = SITE_DATA.site.url;

function withTrailingSlash(route) {
  if (route === "/") return "/";
  return `${route.replace(/\/+$/, "")}/`;
}

function routeToFile(route) {
  const clean = withTrailingSlash(route);
  if (clean === "/") return path.join(DIST, "index.html");
  return path.join(DIST, clean.replace(/^\//, ""), "index.html");
}

function routeFromUrl(url) {
  if (url.startsWith(SITE_URL)) return new URL(url).pathname;
  return url;
}

function findFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const filePath = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...findFiles(filePath));
    else if (entry.name === "index.html" || entry.name === "404.html") out.push(filePath);
  }
  return out;
}

function findFilesByExtension(dir, extension) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const filePath = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...findFilesByExtension(filePath, extension));
    else if (entry.name.endsWith(extension)) out.push(filePath);
  }
  return out;
}

function findAllFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const filePath = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...findAllFiles(filePath));
    else out.push(filePath);
  }
  return out;
}

function getFirst(pattern, html) {
  return pattern.exec(html)?.[1]?.trim() ?? "";
}

function fail(message) {
  failures.push(message);
}

const failures = [];
const htmlFiles = findFiles(DIST);
const titleMap = new Map();
const descriptionMap = new Map();
const generatedRoutes = new Set(["/404/"]);
const linkedRoutes = new Set(["/"]);
const pagesWithKatex = [];
const indexableCanonicals = new Set();
const contextualDiagnosisSources = new Set();
const diagnosisQueryKeys = new Set(["source", "level", "ref", "subject", "degree", "university"]);
const alternatesByCanonical = new Map();
const htmlLanguageByCanonical = new Map();
const editorialBuildPath = path.join(DIST, "editorial-build.json");
const editorialAssetsPath = path.join(DIST, "editorial-assets.json");
let editorialBuild;
let editorialCatalog = { published: [], scheduled: [] };

if (!fs.existsSync(editorialBuildPath)) {
  fail("missing editorial-build.json");
} else {
  try {
    editorialBuild = JSON.parse(fs.readFileSync(editorialBuildPath, "utf8"));
    if (editorialBuild.timeZone !== "Europe/Madrid") {
      fail(`editorial build must use Europe/Madrid; found ${editorialBuild.timeZone}`);
    }
    if (!isIsoDate(editorialBuild.publicationDate)) {
      fail(`editorial build has invalid publicationDate: ${editorialBuild.publicationDate}`);
    } else {
      editorialCatalog = loadEditorialPosts(ROOT, {
        publicationDate: editorialBuild.publicationDate,
      });
    }
  } catch (error) {
    fail(`invalid editorial build or blog frontmatter (${error.message})`);
  }
}

for (const file of htmlFiles) {
  const relative = path.relative(DIST, file).replace(/\\/g, "/");
  if (relative === "404.html") continue;
  const route = relative === "index.html" ? "/" : `/${relative.replace(/index\.html$/, "")}`;
  generatedRoutes.add(withTrailingSlash(route));
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const relative = path.relative(DIST, file).replace(/\\/g, "/");
  const is404 = relative === "404.html";
  const route = is404
    ? "/404/"
    : relative === "index.html"
      ? "/"
      : `/${relative.replace(/index\.html$/, "")}`;
  const isPaginatedArchive = /^\/blog(?:\/categoria\/[^/]+)?\/pagina\/\d+\/$/.test(
    withTrailingSlash(route),
  );
  const title = getFirst(/<title>([\s\S]*?)<\/title>/i, html);
  const description = getFirst(
    /<meta\s+name=["']description["']\s+content=["']([^"']+)["'][^>]*>/i,
    html,
  );
  const canonical = getFirst(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["'][^>]*>/i, html);
  const robots = getFirst(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["'][^>]*>/i, html);
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  const mainTags = html.match(/<main[\s>][^>]*>/gi) ?? [];
  const ogTitle = getFirst(
    /<meta\s+property=["']og:title["']\s+content=["']([^"']+)["'][^>]*>/i,
    html,
  );
  const ogDescription = getFirst(
    /<meta\s+property=["']og:description["']\s+content=["']([^"']+)["'][^>]*>/i,
    html,
  );
  const ogUrl = getFirst(/<meta\s+property=["']og:url["']\s+content=["']([^"']+)["'][^>]*>/i, html);
  const ogImage = getFirst(
    /<meta\s+property=["']og:image["']\s+content=["']([^"']+)["'][^>]*>/i,
    html,
  );
  const twitterCard = getFirst(
    /<meta\s+name=["']twitter:card["']\s+content=["']([^"']+)["'][^>]*>/i,
    html,
  );
  const titleCount = (html.match(/<title>[\s\S]*?<\/title>/gi) ?? []).length;
  const descriptionCount = (html.match(/<meta\s+name=["']description["'][^>]*>/gi) ?? []).length;
  const canonicalCount = (html.match(/<link\s+rel=["']canonical["'][^>]*>/gi) ?? []).length;
  const robotsCount = (html.match(/<meta\s+name=["']robots["'][^>]*>/gi) ?? []).length;
  const htmlLang = getFirst(/<html\s+[^>]*lang=["']([^"']+)["']/i, html);
  const expectedHtmlLang = /-en[\\/]index\.html$/i.test(relative)
    ? "en-GB"
    : SITE_DATA.site.language;
  const hasVisibleBreadcrumbs = /<nav\s+[^>]*aria-label=["'](?:Migas de pan|Breadcrumbs)["']/i.test(
    html,
  );
  const hasBreadcrumbJsonLd = /"@type":"BreadcrumbList"/.test(html);
  const alternates = [
    ...html.matchAll(
      /<link\s+rel=["']alternate["']\s+hreflang=["']([^"']+)["']\s+href=["']([^"']+)["'][^>]*>/gi,
    ),
  ].map((match) => ({ language: match[1], href: match[2] }));

  if (!title) fail(`${relative}: missing title`);
  if (!description) fail(`${relative}: missing meta description`);
  if (titleCount !== 1) fail(`${relative}: expected exactly one title, found ${titleCount}`);
  if (descriptionCount !== 1) {
    fail(`${relative}: expected exactly one meta description, found ${descriptionCount}`);
  }
  if (robotsCount !== 1)
    fail(`${relative}: expected exactly one robots meta, found ${robotsCount}`);
  if (htmlLang !== expectedHtmlLang) {
    fail(`${relative}: expected html lang="${expectedHtmlLang}", found "${htmlLang}"`);
  }
  if (!/<meta\s+name=["']viewport["'][^>]*>/i.test(html)) {
    fail(`${relative}: missing viewport meta`);
  }
  if (!/<link\s+rel=["']icon["'][^>]*href=["']\/favicon\.svg["']/i.test(html)) {
    fail(`${relative}: missing favicon link`);
  }
  if (
    !is404 &&
    canonical !== `${SITE_URL}${withTrailingSlash(route) === "/" ? "/" : withTrailingSlash(route)}`
  ) {
    fail(`${relative}: canonical mismatch (${canonical})`);
  }
  if (!is404 && canonicalCount !== 1) {
    fail(`${relative}: expected exactly one canonical, found ${canonicalCount}`);
  }
  if (is404) {
    if (!/noindex/i.test(robots)) fail(`${relative}: 404 must use noindex`);
    if (canonicalCount !== 0) fail(`${relative}: 404 must not include a canonical`);
  } else if (isPaginatedArchive) {
    if (!/noindex/i.test(robots)) {
      fail(`${relative}: paginated archive must use noindex,follow`);
    }
  } else if (/noindex/i.test(robots)) {
    fail(`${relative}: indexable page contains noindex`);
  }
  if (route === "/") {
    if (hasVisibleBreadcrumbs || hasBreadcrumbJsonLd) {
      fail(`${relative}: home page must not include breadcrumbs`);
    }
  } else if (!is404 && (!hasVisibleBreadcrumbs || !hasBreadcrumbJsonLd)) {
    fail(`${relative}: internal page requires visible and structured breadcrumbs`);
  }
  if (h1Count !== 1) fail(`${relative}: expected exactly one H1, found ${h1Count}`);
  if (mainTags.length !== 1) {
    fail(`${relative}: expected exactly one main landmark, found ${mainTags.length}`);
  } else if (
    !/\sid=["']contenido["']/i.test(mainTags[0]) ||
    !/\stabindex=["']-1["']/i.test(mainTags[0])
  ) {
    fail(`${relative}: main landmark must be the focusable skip-link target`);
  }
  if (!is404) {
    if (titleMap.has(title))
      fail(`${relative}: duplicate title also used by ${titleMap.get(title)}`);
    titleMap.set(title, relative);
    if (descriptionMap.has(description))
      fail(`${relative}: duplicate description also used by ${descriptionMap.get(description)}`);
    descriptionMap.set(description, relative);
    if (!ogTitle || !ogDescription || !ogUrl || !ogImage || !twitterCard) {
      fail(`${relative}: incomplete Open Graph or Twitter metadata`);
    }
    if (canonical && !/noindex/i.test(robots)) indexableCanonicals.add(canonical);
    if (canonical) {
      alternatesByCanonical.set(canonical, alternates);
      htmlLanguageByCanonical.set(canonical, htmlLang);
    }
  }
  if (
    new Set(alternates.map((alternate) => alternate.language.toLowerCase())).size !==
    alternates.length
  ) {
    fail(`${relative}: duplicate hreflang language`);
  }
  if (alternates.length && !alternates.some((alternate) => alternate.language === "x-default")) {
    fail(`${relative}: translated page set is missing x-default`);
  }

  for (const match of html.matchAll(
    /<img\s+[^>]*src=["']([^"']*\/assets\/latex\/[^"']+\.svg)["'][^>]*>/gi,
  )) {
    const beforeImage = html.slice(Math.max(0, match.index - 260), match.index);
    if (!beforeImage.includes('data-graph="latex"')) {
      fail(`${relative}: LaTeX graph ${match[1]} is missing the production graph wrapper`);
    }
    if (!match[0].includes("max-h-[420px]") || !match[0].includes("object-contain")) {
      fail(`${relative}: LaTeX graph ${match[1]} is missing size-safe image classes`);
    }
  }

  for (const match of html.matchAll(/<img\s+[^>]*>/gi)) {
    if (!/\salt=["'][^"']*["']/i.test(match[0])) {
      fail(`${relative}: image is missing alt`);
    }
    if (!/\swidth=["']?\d+/i.test(match[0]) || !/\sheight=["']?\d+/i.test(match[0])) {
      fail(`${relative}: image is missing intrinsic width/height`);
    }
  }

  for (const match of html.matchAll(/<a\s+[^>]*target=["']_blank["'][^>]*>/gi)) {
    const rel = getFirst(/\srel=["']([^"']+)["']/i, match[0]).split(/\s+/);
    if (!rel.includes("noopener") || !rel.includes("noreferrer")) {
      fail(`${relative}: target="_blank" link is missing noopener noreferrer`);
    }
  }

  if (html.includes('class="katex') && !html.includes("<math")) {
    fail(`${relative}: KaTeX content is missing accessible MathML`);
  }
  for (const table of html.matchAll(/<table[\s\S]*?<\/table>/gi)) {
    if (!table[0].includes("<th") || !table[0].includes('scope="col"')) {
      fail(`${relative}: table is missing semantic column headers`);
    }
    const before = html.slice(Math.max(0, (table.index ?? 0) - 300), table.index);
    if (!before.includes('role="region"') || !before.includes('tabindex="0"')) {
      fail(`${relative}: table is missing a keyboard-scrollable region`);
    }
  }

  for (const match of html.matchAll(
    /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      fail(`${relative}: invalid JSON-LD (${error.message})`);
    }
  }

  for (const match of html.matchAll(/\s(?:href|src)=["']([^"']+)["']/gi)) {
    const target = match[1];
    if (target.startsWith("http://") && !target.startsWith("http://127.0.0.1")) {
      fail(`${relative}: insecure HTTP resource or link ${target}`);
      continue;
    }
    if (
      target.startsWith("http") ||
      target.startsWith("mailto:") ||
      target.startsWith("tel:") ||
      target.startsWith("#") ||
      target.startsWith("data:")
    ) {
      continue;
    }
    const [targetWithoutHash] = target.replace(/&amp;/g, "&").split("#");
    const targetUrl = targetWithoutHash ? new URL(targetWithoutHash, SITE_URL) : undefined;
    const targetPath = targetUrl?.pathname ?? "";
    if (targetUrl?.pathname === "/contacto/" && targetUrl.search) {
      for (const key of targetUrl.searchParams.keys()) {
        if (!diagnosisQueryKeys.has(key)) {
          fail(`${relative}: forbidden diagnosis query parameter ${key}`);
        }
      }
      const source = targetUrl.searchParams.get("source");
      if (source) contextualDiagnosisSources.add(source);
    }
    if (!targetPath || targetPath === "/") continue;
    if (targetPath.startsWith("/assets/")) {
      const assetPath = path.join(DIST, targetPath.replace(/^\//, ""));
      if (!fs.existsSync(assetPath)) {
        fail(`${relative}: missing asset ${targetPath}`);
      } else if (targetPath.startsWith("/assets/latex/") && targetPath.endsWith(".svg")) {
        const svg = fs.readFileSync(assetPath, "utf8");
        if (!svg.includes("<svg")) fail(`${relative}: invalid LaTeX SVG asset ${targetPath}`);
      }
      continue;
    }
    const normalized = withTrailingSlash(targetPath);
    linkedRoutes.add(normalized);
    if (
      !generatedRoutes.has(normalized) &&
      !fs.existsSync(path.join(DIST, targetPath.replace(/^\//, "")))
    ) {
      fail(`${relative}: broken internal link ${target}`);
    }
  }

  if (ogImage.startsWith(SITE_URL)) {
    const ogImagePath = path.join(DIST, new URL(ogImage).pathname.replace(/^\//, ""));
    if (!fs.existsSync(ogImagePath)) fail(`${relative}: missing local Open Graph image ${ogImage}`);
  }
}

for (const source of ["campus", "service", "article"]) {
  if (!contextualDiagnosisSources.has(source)) {
    fail(`missing contextual diagnosis link from ${source}`);
  }
}

for (const route of generatedRoutes) {
  if (route !== "/404/" && !linkedRoutes.has(route)) fail(`orphan generated page: ${route}`);
}

for (const [sourceUrl, alternates] of alternatesByCanonical) {
  if (!alternates.length) continue;
  const languageAlternates = alternates.filter((alternate) => alternate.language !== "x-default");
  const xDefault = alternates.find((alternate) => alternate.language === "x-default");
  if (xDefault && !languageAlternates.some((alternate) => alternate.href === xDefault.href)) {
    fail(`${sourceUrl}: x-default must match one of the translated URLs`);
  }

  const sourceLanguage = (htmlLanguageByCanonical.get(sourceUrl) ?? "").toLowerCase().split("-")[0];
  for (const alternate of languageAlternates) {
    if (!indexableCanonicals.has(alternate.href)) {
      fail(`${sourceUrl}: hreflang ${alternate.language} targets a non-indexable URL`);
      continue;
    }
    if (alternate.href === sourceUrl) continue;
    const targetAlternates = alternatesByCanonical.get(alternate.href) ?? [];
    const hasReturnLink = targetAlternates.some(
      (candidate) =>
        candidate.href === sourceUrl &&
        candidate.language !== "x-default" &&
        candidate.language.toLowerCase().split("-")[0] === sourceLanguage,
    );
    if (!hasReturnLink) {
      fail(`${sourceUrl}: hreflang ${alternate.language} has no reciprocal return link`);
    }
  }
}

if (editorialBuild) {
  if (editorialBuild.publishedPosts !== editorialCatalog.published.length) {
    fail(
      `editorial build publishedPosts mismatch: ${editorialBuild.publishedPosts} != ${editorialCatalog.published.length}`,
    );
  }
  if (editorialBuild.scheduledPosts !== editorialCatalog.scheduled.length) {
    fail(
      `editorial build scheduledPosts mismatch: ${editorialBuild.scheduledPosts} != ${editorialCatalog.scheduled.length}`,
    );
  }
}

if (!fs.existsSync(editorialAssetsPath)) {
  fail("missing editorial-assets.json");
} else {
  try {
    const editorialAssets = JSON.parse(fs.readFileSync(editorialAssetsPath, "utf8"));
    if (editorialAssets.publicationDate !== editorialBuild?.publicationDate) {
      fail("editorial asset manifest publicationDate does not match the editorial build");
    }
    const sharedPath = path.join(DIST, editorialAssets.sharedMetadataFile ?? "");
    if (!editorialAssets.sharedMetadataFile || !fs.existsSync(sharedPath)) {
      fail("editorial asset manifest is missing the shared metadata chunk");
    } else {
      const sharedGzipBytes = zlib.gzipSync(fs.readFileSync(sharedPath)).length;
      if (sharedGzipBytes > 120 * 1024) {
        fail(`shared editorial metadata exceeds 120 KiB gzip (${sharedGzipBytes} bytes)`);
      }
    }

    const bodyFiles = new Set();
    for (const post of editorialCatalog.published) {
      const asset = editorialAssets.posts?.[post.slug];
      if (!asset) {
        fail(`${post.file}: missing lazy body chunk in editorial asset manifest`);
        continue;
      }
      bodyFiles.add(asset);
      const assetPath = path.join(DIST, asset);
      if (!fs.existsSync(assetPath)) {
        fail(`${post.file}: lazy body chunk does not exist (${asset})`);
        continue;
      }
      const gzipBytes = zlib.gzipSync(fs.readFileSync(assetPath)).length;
      if (gzipBytes > 96 * 1024) {
        fail(`${post.file}: lazy body chunk exceeds 96 KiB gzip (${gzipBytes} bytes)`);
      }
    }
    if (bodyFiles.size !== editorialCatalog.published.length) {
      fail(
        `expected one lazy body chunk per published post; found ${bodyFiles.size} for ${editorialCatalog.published.length}`,
      );
    }
    for (const post of editorialCatalog.scheduled) {
      if (editorialAssets.posts?.[post.slug]) {
        fail(`${post.file}: scheduled post leaked into editorial asset manifest`);
      }
    }
  } catch (error) {
    fail(`invalid editorial asset manifest (${error.message})`);
  }
}

for (const post of editorialCatalog.published) {
  const source = fs.readFileSync(post.absolutePath, "utf8");
  const htmlPath = routeToFile(`/blog/${post.slug}/`);
  if (!fs.existsSync(htmlPath)) {
    fail(`${path.relative(ROOT, post.absolutePath)}: published post has no generated HTML`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  const jsonLdNodes = [];
  for (const match of html.matchAll(
    /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      jsonLdNodes.push(JSON.parse(match[1]));
    } catch {
      // The general JSON-LD validation above reports the parsing error.
    }
  }
  const blogPosting = jsonLdNodes.find((node) => node?.["@type"] === "BlogPosting");
  if (!blogPosting) {
    fail(`${path.relative(DIST, htmlPath).replace(/\\/g, "/")}: missing BlogPosting JSON-LD`);
  } else {
    if (blogPosting.datePublished !== post.data.date) {
      fail(`${post.file}: JSON-LD datePublished does not match frontmatter date`);
    }
    if (blogPosting.dateModified !== post.data.updated) {
      fail(`${post.file}: JSON-LD dateModified does not match frontmatter updated`);
    }
  }

  if (/(\\\(|\\\[|\$\$|\$[^$\n]+\$)/.test(source)) {
    if (!html.includes('class="katex')) {
      fail(
        `${path.relative(DIST, htmlPath).replace(/\\/g, "/")}: math was not rendered with KaTeX`,
      );
    } else {
      pagesWithKatex.push(htmlPath);
    }
  }
}

const generatedHtml = htmlFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
const generatedJavaScript = findFilesByExtension(path.join(DIST, "assets"), ".js")
  .map((file) => fs.readFileSync(file, "utf8"))
  .join("\n");
for (const post of editorialCatalog.scheduled) {
  const route = `/blog/${post.slug}/`;
  if (fs.existsSync(routeToFile(route))) fail(`${post.file}: scheduled post generated HTML`);
  if (generatedHtml.includes(route))
    fail(`${post.file}: scheduled post is linked from generated HTML`);
  const privateContentProbes = [
    post.data.description,
    post.body.split(/\r?\n/).find((line) => line.trim().length >= 80),
  ].filter((probe) => probe?.length >= 40);
  if (privateContentProbes.some((probe) => generatedJavaScript.includes(probe))) {
    fail(`${post.file}: scheduled post content leaked into JS assets`);
  }
}

const evidencePages = SITE_DATA.servicePages.filter((page) => page.academicEvidence);
for (const page of evidencePages) {
  const evidence = page.academicEvidence;
  const requiredFields = [
    "academicYear",
    "university",
    "degree",
    "subjectCode",
    "credits",
    "course",
    "semester",
    "verifiedOn",
    "disclaimer",
  ];
  for (const field of requiredFields) {
    if (!String(evidence[field] ?? "").trim()) {
      fail(`${page.path}: academic evidence is missing ${field}`);
    }
  }
  if (!/no est[aá] afiliado/i.test(evidence.disclaimer)) {
    fail(`${page.path}: academic evidence must state that Método Nebula is not affiliated`);
  }
  if (!Array.isArray(evidence.sources) || evidence.sources.length < 2) {
    fail(`${page.path}: academic evidence needs at least two official sources`);
  }
  for (const source of evidence.sources ?? []) {
    if (!source.label || !/^https:\/\//.test(source.url ?? "")) {
      fail(`${page.path}: academic evidence has an invalid source`);
    }
  }
  const htmlPath = routeToFile(page.path);
  if (!fs.existsSync(htmlPath)) {
    fail(`${page.path}: academic evidence page was not generated`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  if (!html.includes('data-academic-evidence="verified"')) {
    fail(`${page.path}: generated page is missing its verified evidence block`);
  }
  if (!html.includes(evidence.disclaimer)) {
    fail(`${page.path}: generated page is missing the affiliation disclaimer`);
  }
  if (html.includes(evidence.subjectCode)) {
    fail(`${page.path}: generated page exposes the internal subject code`);
  }
  for (const source of evidence.sources ?? []) {
    if (html.includes(source.url) || html.includes(source.url.replaceAll("&", "&amp;"))) {
      fail(`${page.path}: generated page exposes internal source ${source.label}`);
    }
  }
}

const uaUniversityHubPath = "/clases-particulares/universidad-alicante/";
for (const [route, label] of [
  ["/campus/universidad/", "Campus universitario"],
  [uaUniversityHubPath, "hub de Universidad de Alicante"],
]) {
  const htmlPath = routeToFile(route);
  if (!fs.existsSync(htmlPath)) {
    fail(`${label}: generated page is missing`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  for (const page of evidencePages) {
    if (!html.includes(page.path)) {
      fail(`${label}: missing link to ${page.path}`);
    }
  }
}

const engineeringHubHtml = fs.readFileSync(routeToFile("/clases-particulares/ingenieria/"), "utf8");
for (const page of evidencePages.filter(
  (page) => page.academicEvidence?.degree === "Grado en Ingeniería Aeroespacial",
)) {
  if (!engineeringHubHtml.includes(page.path)) {
    fail(`hub de Ingeniería: missing link to ${page.path}`);
  }
}

if (pagesWithKatex.length) {
  const cssFiles = findFilesByExtension(path.join(DIST, "assets"), ".css");
  const hasKatexCss = cssFiles.some((file) => fs.readFileSync(file, "utf8").includes(".katex"));
  if (!hasKatexCss) fail("KaTeX HTML generated, but no published CSS asset contains .katex");
}

const sitemapPath = path.join(DIST, "sitemap.xml");
const sitemapLastmodByUrl = new Map();
if (!fs.existsSync(sitemapPath)) {
  fail("missing sitemap.xml");
} else {
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  const sitemapUrls = new Set();
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    sitemapUrls.add(match[1]);
    const route = withTrailingSlash(routeFromUrl(match[1]));
    if (!generatedRoutes.has(route)) fail(`sitemap loc has no generated file: ${match[1]}`);
  }
  if (sitemapUrls.size !== [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].length) {
    fail("sitemap contains duplicate URLs");
  }
  for (const block of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = getFirst(/<loc>([^<]+)<\/loc>/i, block[1]);
    const lastmod = getFirst(/<lastmod>([^<]+)<\/lastmod>/i, block[1]);
    if (loc) sitemapLastmodByUrl.set(loc, lastmod);
    if (lastmod && !/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) {
      fail(`sitemap contains invalid lastmod: ${lastmod}`);
    }
  }
  for (const canonical of indexableCanonicals) {
    if (!sitemapUrls.has(canonical)) fail(`canonical URL missing from sitemap: ${canonical}`);
  }
  for (const url of sitemapUrls) {
    if (!indexableCanonicals.has(url)) fail(`sitemap URL is not an indexable canonical: ${url}`);
  }
}

const rssPath = path.join(DIST, "rss.xml");
const rss = fs.existsSync(rssPath) ? fs.readFileSync(rssPath, "utf8") : "";
for (const post of editorialCatalog.published) {
  const url = `${SITE_URL}/blog/${post.slug}/`;
  if (!rss.includes(`<link>${url}</link>`)) fail(`${post.file}: published post missing from RSS`);
  const expectedPubDate = new Date(`${post.data.date}T00:00:00Z`).toUTCString();
  const item = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)].find((match) =>
    match[1].includes(`<link>${url}</link>`),
  )?.[1];
  if (!item || !item.includes(`<pubDate>${expectedPubDate}</pubDate>`)) {
    fail(`${post.file}: RSS pubDate does not match frontmatter date`);
  }
  if (sitemapLastmodByUrl.get(url) !== post.data.updated) {
    fail(`${post.file}: sitemap lastmod does not match frontmatter updated`);
  }
}
for (const post of editorialCatalog.scheduled) {
  const url = `${SITE_URL}/blog/${post.slug}/`;
  if (rss.includes(url)) fail(`${post.file}: scheduled post leaked into RSS`);
  if (sitemapLastmodByUrl.has(url)) fail(`${post.file}: scheduled post leaked into sitemap`);
}

for (const required of [
  "CNAME",
  ".nojekyll",
  ".static-output-manifest",
  "robots.txt",
  "rss.xml",
  "editorial-build.json",
  "editorial-assets.json",
  "404.html",
  "og-nebula.png",
]) {
  if (!fs.existsSync(path.join(DIST, required))) fail(`missing ${required}`);
}

const robotsPath = path.join(DIST, "robots.txt");
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, "utf8");
  if (!/^User-agent:\s*\*\s*$/im.test(robots) || !/^Allow:\s*\/\s*$/im.test(robots)) {
    fail("robots.txt does not explicitly allow crawling");
  }
  if (/^Disallow:/im.test(robots)) fail("robots.txt contains an unexpected Disallow rule");
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
    fail("robots.txt is missing the canonical sitemap URL");
  }
}

const cnamePath = path.join(DIST, "CNAME");
if (fs.existsSync(cnamePath) && fs.readFileSync(cnamePath, "utf8").trim() !== "metodonebula.es") {
  fail("CNAME does not contain the canonical domain");
}

if (fs.existsSync(path.join(DIST, "_redirects"))) {
  fail("unexpected _redirects fallback could create soft 404 responses");
}

const manifestPath = path.join(DIST, ".static-output-manifest");
if (fs.existsSync(manifestPath)) {
  const manifestEntries = fs.readFileSync(manifestPath, "utf8").split(/\r?\n/).filter(Boolean);
  const actualFiles = findAllFiles(DIST)
    .map((file) => path.relative(DIST, file).replace(/\\/g, "/"))
    .sort();
  if (manifestEntries.some((entry) => entry.startsWith("/") || entry.includes(".."))) {
    fail("static output manifest contains an unsafe path");
  }
  if (manifestEntries.join("\n") !== actualFiles.join("\n")) {
    fail("static output manifest does not exactly match dist");
  }
}

if (failures.length) {
  console.error("SEO validation failed:");
  for (const item of failures) console.error(`- ${item}`);
  process.exit(1);
}

console.log(`SEO validation passed for ${htmlFiles.length} HTML files.`);
