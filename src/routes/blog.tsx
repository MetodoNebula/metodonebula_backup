import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";

import { PageShell, PrimaryCTA } from "../components/site";
import { trackEvent } from "../lib/analytics";
import { buildDiagnosisHref, inferDiagnosisLevel } from "../lib/diagnosis-context.mjs";
import { MarkdownContent } from "../lib/markdown";
import {
  formatDate,
  getAllPosts,
  getPageItems,
  getPost,
  getPostsByCategory,
  getRelatedPosts,
  getTotalPages,
  loadPost,
  type Post,
} from "../lib/posts";
import { Link } from "../lib/router";
import { usePageMeta } from "../lib/seo";
import {
  absoluteUrl,
  blogCategoryPagePath,
  blogCategoryPath,
  blogPagePath,
  findBlogCategory,
  siteData,
  type BlogCategory,
} from "../lib/site-data";

const FEATURED_POST_SLUGS = [
  "que-prueba-estadistica-utilizar-guia-test-correcto",
  "como-aprobar-calculo-i-ingenieria-seis-semanas",
  "preparar-selectividad-con-calendario",
  "pau-matematicas-integrales-areas",
];

function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

function BlogLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-spark/35 bg-spark/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-spark">
      <span className="h-1.5 w-1.5 rounded-full bg-spark" />
      {children}
    </span>
  );
}

function PostMeta({ post }: { post: Post }) {
  const isEnglish = post.language === "en";
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <span className="rounded-full border border-spark/40 bg-spark/10 px-3 py-1 font-medium uppercase tracking-[0.18em] text-spark">
        {isEnglish && post.category === "Exámenes internacionales"
          ? "International exams"
          : post.category || post.tag}
      </span>
      {post.date && (
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatDate(post.date, post.language)}
        </span>
      )}
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" />
        {post.readingMinutes} {isEnglish ? "min read" : "min de lectura"}
      </span>
    </div>
  );
}

function PostCard({ post, headingLevel = 2 }: { post: Post; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  const isEnglish = post.language === "en";
  return (
    <Link
      to={`/blog/${post.slug}/`}
      className="nebula-card group flex h-full flex-col rounded-3xl p-7 transition-colors hover:border-action/35 hover:bg-action/5"
    >
      <PostMeta post={post} />
      <Heading className="mt-5 font-display text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-spark">
        {post.title}
      </Heading>
      <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">{post.description}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-link">
        {isEnglish ? "Read post" : "Leer entrada"}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

function getPostHeadings(body: string): Array<{ id: string; text: string }> {
  return Array.from(body.matchAll(/^##\s+(.+)$/gm))
    .slice(0, 8)
    .map((match) => {
      const text = match[1].replace(/\*\*/g, "").trim();
      const id = text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      return { id, text };
    });
}

function PaginationNav({
  currentPage,
  totalPages,
  pathForPage,
  label = "Paginación del blog",
}: {
  currentPage: number;
  totalPages: number;
  pathForPage: (page: number) => string;
  label?: string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const linkClass =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-white/10 px-3 text-sm font-medium text-link transition-colors hover:border-action/35 hover:bg-action/5";
  const activeClass =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-action/50 bg-action px-3 text-sm font-semibold text-primary-foreground";

  return (
    <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label={label}>
      {currentPage > 1 && (
        <Link to={pathForPage(currentPage - 1)} className={linkClass} rel="prev">
          Anterior
        </Link>
      )}
      {pages.map((page) =>
        page === currentPage ? (
          <span key={page} className={activeClass} aria-current="page">
            {page}
          </span>
        ) : (
          <Link key={page} to={pathForPage(page)} className={linkClass}>
            {page}
          </Link>
        ),
      )}
      {currentPage < totalPages && (
        <Link to={pathForPage(currentPage + 1)} className={linkClass} rel="next">
          Siguiente
        </Link>
      )}
    </nav>
  );
}

export function BlogIndex({ pageNumber = 1 }: { pageNumber?: number }) {
  const posts = getAllPosts();
  const totalPages = getTotalPages(posts);
  const currentPage = Number.isInteger(pageNumber) ? pageNumber : 1;
  if (currentPage < 1 || currentPage > totalPages) {
    return <PostNotFound />;
  }
  return <BlogIndexView posts={posts} currentPage={currentPage} totalPages={totalPages} />;
}

function BlogIndexView({
  posts,
  currentPage,
  totalPages,
}: {
  posts: Post[];
  currentPage: number;
  totalPages: number;
}) {
  const page = siteData.corePages.find((item) => item.kind === "blog")!;
  const path = blogPagePath(currentPage);
  const paginatedPosts = getPageItems(posts, currentPage);
  const featuredPosts = FEATURED_POST_SLUGS.map((slug) => getPost(slug)).filter(
    (post): post is Post => Boolean(post),
  );
  const pillarPosts = siteData.blogCategories
    .map((category) => getPost(category.pillarPost))
    .filter((post): post is Post => Boolean(post));
  usePageMeta({
    title:
      currentPage === 1
        ? page.title
        : `${page.h1}, página ${currentPage} | ${siteData.site.displayName}`,
    description:
      currentPage === 1
        ? page.description
        : `Página ${currentPage} del blog de Método Nebula: guías académicas, problemas resueltos y estrategias de estudio.`,
    path,
    robots: currentPage > 1 ? "noindex,follow" : "index,follow",
    prevPath: currentPage > 1 ? blogPagePath(currentPage - 1) : undefined,
    nextPath: currentPage < totalPages ? blogPagePath(currentPage + 1) : undefined,
  });

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: page.h1,
          description: page.description,
          url: absoluteUrl(path),
          publisher: { "@type": "EducationalOrganization", name: siteData.site.displayName },
        }}
      />
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="nebula-aurora pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px blog-title-line opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-14 md:pt-24 md:pb-16">
          <div className="max-w-3xl">
            <BlogLabel>Blog</BlogLabel>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] nebula-gradient-text md:text-6xl">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
              {currentPage === 1
                ? page.intro
                : `Página ${currentPage} de ${totalPages} del archivo del blog.`}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          {currentPage === 1 && (
            <div className="mb-14 space-y-14">
              <section>
                <h2 className="font-display text-2xl font-semibold nebula-heading-text">
                  Contenidos destacados
                </h2>
                <div className="mt-6 grid gap-5 lg:grid-cols-3">
                  {featuredPosts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold nebula-heading-text">
                  Guías principales
                </h2>
                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                  {pillarPosts.map((post) => (
                    <PostCard key={post.slug} post={post} headingLevel={3} />
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold nebula-heading-text">
                  Categorías
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {siteData.blogCategories.map((category) => (
                    <Link
                      key={category.slug}
                      to={blogCategoryPath(category.slug)}
                      className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 transition-colors hover:border-action/35 hover:bg-action/5"
                    >
                      <span className="text-sm font-semibold text-link">{category.name}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {category.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          )}

          {posts.length === 0 ? (
            <p className="text-muted-foreground">Todavía no hay entradas publicadas.</p>
          ) : (
            <>
              <h2 className="font-display text-2xl font-semibold nebula-heading-text">
                {currentPage === 1 ? "Artículos recientes" : `Archivo, página ${currentPage}`}
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {paginatedPosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
              <PaginationNav
                currentPage={currentPage}
                totalPages={totalPages}
                pathForPage={blogPagePath}
              />
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}

export function BlogCategoryPage({ slug, pageNumber = 1 }: { slug: string; pageNumber?: number }) {
  const category = findBlogCategory(slug);
  if (!category) {
    return <PostNotFound />;
  }

  const posts = getPostsByCategory(category.name);
  const totalPages = getTotalPages(posts);
  const currentPage = Number.isInteger(pageNumber) ? pageNumber : 1;
  if (currentPage < 1 || currentPage > totalPages) {
    return <PostNotFound />;
  }

  return (
    <BlogCategoryView
      category={category}
      posts={posts}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}

function BlogCategoryView({
  category,
  posts,
  currentPage,
  totalPages,
}: {
  category: BlogCategory;
  posts: Post[];
  currentPage: number;
  totalPages: number;
}) {
  const path = blogCategoryPagePath(category.slug, currentPage);
  const paginatedPosts = getPageItems(posts, currentPage);
  const pillarPost = getPost(category.pillarPost);
  const relatedService = siteData.servicePages.find(
    (service) => service.path === category.relatedService,
  );
  const title =
    currentPage === 1
      ? `${category.name}: artículos y guías | ${siteData.site.displayName}`
      : `${category.name}: artículos y guías, página ${currentPage} | ${siteData.site.displayName}`;
  const description =
    currentPage === 1
      ? `${category.description} Artículos prácticos de Método Nebula para estudiar con más estructura.`
      : `Página ${currentPage} de la categoría ${category.name}: artículos prácticos de Método Nebula para estudiar con más estructura.`;

  usePageMeta({
    title,
    description,
    path,
    robots: currentPage > 1 ? "noindex,follow" : "index,follow",
    prevPath: currentPage > 1 ? blogCategoryPagePath(category.slug, currentPage - 1) : undefined,
    nextPath:
      currentPage < totalPages ? blogCategoryPagePath(category.slug, currentPage + 1) : undefined,
  });

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url: absoluteUrl(path),
          isPartOf: {
            "@type": "Blog",
            name: siteData.corePages.find((item) => item.kind === "blog")?.h1,
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog/") },
            { "@type": "ListItem", position: 3, name: category.name, item: absoluteUrl(path) },
          ],
        }}
      />
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="nebula-aurora pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px blog-title-line opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-12 md:pt-16">
          <Link
            to="/blog/"
            className="inline-flex items-center gap-2 text-sm text-link transition-colors hover:text-link"
          >
            <ArrowLeft className="h-4 w-4" />
            Todas las categorías
          </Link>
          <div className="mt-8">
            <BlogLabel>Categoría</BlogLabel>
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-foreground md:text-6xl">
            {category.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
            {currentPage === 1
              ? category.description
              : `Página ${currentPage} de ${totalPages} de esta categoría.`}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          {currentPage === 1 && (
            <div className="mb-12 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
              {pillarPost && (
                <section>
                  <h2 className="font-display text-2xl font-semibold nebula-heading-text">
                    Guía principal
                  </h2>
                  <div className="mt-5">
                    <PostCard post={pillarPost} />
                  </div>
                </section>
              )}
              {relatedService && (
                <aside className="rounded-3xl border border-white/8 bg-white/[0.02] p-7">
                  <h2 className="font-display text-2xl font-semibold nebula-heading-text">
                    Apoyo relacionado
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Si esta categoría conecta con una asignatura o examen real, la página de
                    servicio explica el acompañamiento, los contenidos y el siguiente paso.
                  </p>
                  <Link
                    to={relatedService.path}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-link underline-offset-4 hover:underline"
                  >
                    {relatedService.h1}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </aside>
              )}
            </div>
          )}
          {posts.length === 0 ? (
            <p className="text-muted-foreground">Todavía no hay entradas en esta categoría.</p>
          ) : (
            <>
              <h2 className="font-display text-2xl font-semibold nebula-heading-text">
                Artículos de {category.name}
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {paginatedPosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
              <PaginationNav
                currentPage={currentPage}
                totalPages={totalPages}
                pathForPage={(page) => blogCategoryPagePath(category.slug, page)}
                label={`Paginación de ${category.name}`}
              />
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}

export function BlogPost({ slug }: { slug: string }) {
  const summary = getPost(slug);
  const [loadedPost, setLoadedPost] = useState<Post>();
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadedPost(undefined);
    setLoadFailed(false);
    if (!summary) return () => undefined;

    loadPost(slug)
      .then((post) => {
        if (active) setLoadedPost(post);
      })
      .catch(() => {
        if (active) setLoadFailed(true);
      });

    return () => {
      active = false;
    };
  }, [slug, summary]);

  if (!summary) {
    return <PostNotFound />;
  }
  if (loadFailed) return <PostLoadError post={summary} />;
  if (!loadedPost || loadedPost.slug !== slug) return <PostLoading post={summary} />;

  return <PostView post={loadedPost} />;
}

function PostLoading({ post }: { post: Post }) {
  const isEnglish = post.language === "en";
  return (
    <PageShell language={post.language}>
      <article aria-busy="true" aria-live="polite">
        <header className="relative overflow-hidden border-b border-white/5">
          <div className="nebula-aurora pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-3xl px-6 pt-12 pb-12 md:pt-16">
            <BlogLabel>{post.category}</BlogLabel>
            <h1 className="mt-5 font-display text-3xl font-bold leading-[1.1] text-foreground md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">{post.description}</p>
          </div>
        </header>
        <div className="mx-auto max-w-3xl px-6 py-14">
          <p className="text-sm text-muted-foreground">
            {isEnglish ? "Loading article…" : "Cargando el artículo…"}
          </p>
        </div>
      </article>
    </PageShell>
  );
}

function PostLoadError({ post }: { post: Post }) {
  const isEnglish = post.language === "en";
  return (
    <PageShell language={post.language}>
      <main className="mx-auto max-w-3xl px-6 py-20">
        <BlogLabel>{post.category}</BlogLabel>
        <h1 className="mt-5 font-display text-3xl font-bold text-foreground">{post.title}</h1>
        <p className="mt-5 text-muted-foreground">
          {isEnglish
            ? "The article could not be loaded. Please refresh the page or return to the blog."
            : "No se ha podido cargar el artículo. Actualiza la página o vuelve al blog."}
        </p>
        <Link to="/blog/" className="mt-8 inline-flex text-link underline-offset-4 hover:underline">
          {isEnglish ? "Return to the blog" : "Volver al blog"}
        </Link>
      </main>
    </PageShell>
  );
}

function splitAfterSecondSection(markdown: string): [string, string] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const headings = lines
    .map((line, index) => (/^##\s+/.test(line) ? index : -1))
    .filter((index) => index >= 0);
  const splitAt = headings[2];
  if (splitAt === undefined) return [markdown, ""];
  return [lines.slice(0, splitAt).join("\n").trim(), lines.slice(splitAt).join("\n").trim()];
}

function PostView({ post }: { post: Post }) {
  const path = `/blog/${post.slug}/`;
  const related = getRelatedPosts(post, 3);
  const category = siteData.blogCategories.find((item) => item.name === post.category);
  const relatedService = siteData.servicePages.find(
    (service) => service.path === post.relatedService,
  );
  const headings = getPostHeadings(post.body);
  const translation = post.translation ? getPost(post.translation) : undefined;
  const isEnglish = post.language === "en";
  const isInternationalPost =
    post.category.toLowerCase().includes("internacional") ||
    /(^|-)(gcse|igcse|ib)(-|$)/.test(post.slug);
  const campusPath = isInternationalPost ? "/campus/gcse-ib/" : "/campus/universidad/";
  const diagnosisHref = buildDiagnosisHref({
    source: "article",
    ref: post.slug,
    level: inferDiagnosisLevel(post.slug, post.category, post.title),
    subject: post.title,
  });
  const [articleLead, articleRemainder] = splitAfterSecondSection(post.body);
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
      name: siteData.site.author.name,
      jobTitle: siteData.site.author.jobTitle,
      url: absoluteUrl(siteData.site.author.path),
      sameAs: siteData.site.author.profileUrl ? [siteData.site.author.profileUrl] : undefined,
      knowsAbout: siteData.site.author.knowsAbout,
    },
    datePublished: post.date,
    dateModified: post.updated,
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: isEnglish ? "en-GB" : "es-ES",
    publisher: {
      "@type": "EducationalOrganization",
      name: siteData.site.displayName,
      logo: { "@type": "ImageObject", url: absoluteUrl(siteData.site.logo) },
    },
    ...(post.image && post.image !== siteData.site.logo ? { image: absoluteUrl(post.image) } : {}),
  };
  usePageMeta({
    title: post.seoTitle || `${post.title} | ${siteData.site.displayName}`,
    description: post.description,
    path,
    type: "article",
    image: post.image,
    language: post.language,
    alternates: translation
      ? [
          { language: post.language === "en" ? "en" : "es", path },
          {
            language: translation.language === "en" ? "en" : "es",
            path: `/blog/${translation.slug}/`,
          },
          {
            language: "x-default",
            path: isInternationalPost
              ? post.language === "en"
                ? path
                : `/blog/${translation.slug}/`
              : post.language === "es"
                ? path
                : `/blog/${translation.slug}/`,
          },
          ...(post.language === "en"
            ? [{ language: "en-GB", path }]
            : translation.language === "en"
              ? [{ language: "en-GB", path: `/blog/${translation.slug}/` }]
              : []),
        ]
      : [],
  });
  useEffect(() => {
    trackEvent("view_blog_article", { slug: post.slug, category: post.category });
  }, [post.category, post.slug]);

  return (
    <PageShell language={post.language}>
      <JsonLd data={blogPosting} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog/") },
            { "@type": "ListItem", position: 3, name: post.title, item: absoluteUrl(path) },
          ],
        }}
      />
      <article>
        <header className="relative overflow-hidden border-b border-white/5">
          <div className="nebula-aurora pointer-events-none absolute inset-0 opacity-50" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px blog-title-line opacity-70" />
          <div className="relative mx-auto max-w-3xl px-6 pt-12 pb-12 md:pt-16">
            <Link
              to="/blog/"
              className="inline-flex items-center gap-2 text-sm text-link transition-colors hover:text-link"
            >
              <ArrowLeft className="h-4 w-4" />
              {isEnglish ? "All posts" : "Todas las entradas"}
            </Link>
            <div className="mt-8">
              <PostMeta post={post} />
            </div>
            {translation && (
              <Link
                to={`/blog/${translation.slug}/`}
                hrefLang={translation.language}
                className="mt-5 inline-flex rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-link hover:border-action/35"
              >
                {isEnglish ? "Leer en español" : "Read in English"}
              </Link>
            )}
            <h1 className="mt-5 font-display text-3xl font-bold leading-[1.1] text-foreground md:text-5xl">
              {post.title}
            </h1>
            {post.description && (
              <p className="mt-5 text-lg text-muted-foreground">{post.description}</p>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-6 py-14 text-[1.05rem]">
          {headings.length >= 4 && (
            <nav
              aria-label={isEnglish ? "Article contents" : "Índice del artículo"}
              className="mb-10 rounded-3xl border border-white/8 bg-white/[0.02] p-6 text-sm"
            >
              <p className="font-display font-semibold text-foreground">
                {isEnglish ? "Contents" : "Índice"}
              </p>
              <ol className="mt-4 space-y-2">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      className="break-words text-link underline-offset-4 hover:underline"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <MarkdownContent markdown={articleLead} />

          <aside className="my-10 overflow-hidden rounded-3xl border border-action/25 bg-action/[0.06] p-6 md:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-spark">
              {isEnglish ? "Guided study route" : "Ruta de estudio guiada"}
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold text-foreground md:text-2xl">
              {isEnglish
                ? "Practise this topic with a structured campus route"
                : "Practica este tema con una ruta estructurada en el Campus"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {isEnglish
                ? "Check the available syllabus coverage and combine clear theory, worked examples and graded practice."
                : "Comprueba si tu asignatura está cubierta y combina teoría clara, ejemplos resueltos y práctica graduada según tu temario."}
            </p>
            <Link
              to={campusPath}
              onClick={() =>
                trackEvent("click_campus_from_post", {
                  slug: post.slug,
                  destination: campusPath,
                  placement: "after_second_section",
                })
              }
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-action px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-action/90"
            >
              {isEnglish
                ? "Explore the campus"
                : isInternationalPost
                  ? "Explorar el Campus GCSE e IB"
                  : "Comprobar mi asignatura"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>

          {articleRemainder && <MarkdownContent markdown={articleRemainder} />}

          <aside
            className="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-6"
            aria-label={isEnglish ? "Article author" : "Autor del artículo"}
          >
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-spark">
              {isEnglish ? "Author" : "Autoría"}
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
              Método Nebula
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {isEnglish
                ? "Content reviewed by Método Nebula's lead teacher, a Mathematics graduate with a master's background in Big Data and Artificial Intelligence and experience in education and technology."
                : "Contenido revisado por el responsable docente de Método Nebula, graduado en Matemáticas, con formación de máster en Big Data e Inteligencia Artificial y experiencia docente y tecnológica."}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <Link to="/sobre-nebula/" className="text-link underline-offset-4 hover:underline">
                {isEnglish
                  ? "About the method and teacher"
                  : "Conocer el método y el perfil docente"}
              </Link>
              {siteData.site.author.profileUrl && (
                <a
                  href={siteData.site.author.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline-offset-4 hover:underline"
                >
                  {isEnglish ? "View professional profile" : "Ver perfil profesional"}
                </a>
              )}
            </div>
          </aside>

          <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-center">
            <h2 className="font-display text-2xl font-semibold nebula-heading-text">
              {isEnglish
                ? "Would you like to turn this idea into exam marks?"
                : "¿Quieres convertir esta idea en puntos de examen?"}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
              {isEnglish
                ? "Método Nebula combines structured theory, graded exercises and fully worked exam questions in a study plan adapted to your level and deadline."
                : "El campus de Método Nebula reúne teoría estructurada, ejercicios graduados y exámenes resueltos dentro de un plan adaptado a tu nivel, tu temario y tu fecha."}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to={campusPath}
                onClick={() =>
                  trackEvent("click_campus_from_post", {
                    slug: post.slug,
                    destination: campusPath,
                  })
                }
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-action px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.62_0.22_265/0.7)] transition-all hover:translate-y-[-1px] hover:bg-action/90"
              >
                {isEnglish
                  ? "See how the virtual campus works"
                  : isInternationalPost
                    ? "Ver el Campus GCSE e IB"
                    : "Comprobar mi asignatura en el Campus"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              {relatedService && (
                <Link
                  to={relatedService.path}
                  onClick={() =>
                    trackEvent("click_service_cta", {
                      path: window.location.pathname,
                      destination: relatedService.path,
                    })
                  }
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-link transition-colors hover:border-white/30 hover:bg-white/[0.05]"
                >
                  {isEnglish ? "View related tutoring" : "Ver clases de la asignatura"}
                </Link>
              )}
              <Link
                to={diagnosisHref}
                onClick={() =>
                  trackEvent("request_diagnosis", {
                    path: window.location.pathname,
                    source: "article",
                  })
                }
                className="inline-flex items-center justify-center px-3 py-3 text-sm font-medium text-link underline-offset-4 hover:underline"
              >
                {isEnglish ? "Request an initial assessment" : "Solicitar diagnóstico"}
              </Link>
            </div>
          </div>
        </div>
      </article>

      {category && (
        <section className="border-t border-white/5 py-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-muted-foreground">
              {isEnglish ? "This article is part of " : "Este artículo forma parte del clúster de "}
              <Link to={blogCategoryPath(category.slug)} className="text-link hover:underline">
                {isEnglish ? "International exams" : category.name}
              </Link>
              .
            </p>
            {relatedService && (
              <Link
                to={relatedService.path}
                className="text-sm font-medium text-link underline-offset-4 hover:underline"
              >
                {isEnglish ? "Related support" : "Servicio relacionado"}: {relatedService.h1}
              </Link>
            )}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-white/5 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="font-display text-2xl font-semibold nebula-heading-text">
              {isEnglish ? "Keep reading" : "Seguir leyendo"}
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}/`}
                  className="nebula-card group flex h-full flex-col rounded-3xl p-7 transition-transform hover:-translate-y-1"
                >
                  <PostMeta post={p} />
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-spark">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}

function PostNotFound() {
  usePageMeta({
    title: `Entrada no encontrada | ${siteData.site.displayName}`,
    description: "No encontramos esta entrada del blog de Método Nebula.",
    path: "/blog/",
    robots: "noindex,follow",
  });
  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-6 py-28 text-center">
        <BlogLabel>Blog</BlogLabel>
        <h1 className="mt-5 font-display text-3xl font-bold md:text-4xl">
          No encontramos esta entrada
        </h1>
        <p className="mt-4 text-muted-foreground">
          Puede que el enlace haya cambiado o que la entrada ya no exista.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            to="/blog/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3 text-sm font-medium transition-colors hover:border-white/30 hover:bg-white/[0.05]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al blog
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
