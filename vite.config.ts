import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

import { loadEditorialPosts, resolvePublicationDate } from "./scripts/editorial-content.mjs";

const virtualPostsId = "virtual:nebula-published-posts";
const resolvedVirtualPostsId = `\0${virtualPostsId}`;
const root = __dirname;
const publicationDate = resolvePublicationDate();

process.env.VITE_NEBULA_BUILD_DATE = publicationDate;

function editorialPostsPlugin(): Plugin {
  let publishedSlugs: string[] = [];
  return {
    name: "nebula-editorial-posts",
    resolveId(id: string) {
      return id === virtualPostsId ? resolvedVirtualPostsId : undefined;
    },
    load(id: string) {
      if (id !== resolvedVirtualPostsId) return undefined;
      const { published } = loadEditorialPosts(root, { publicationDate });
      publishedSlugs = published.map((post) => post.slug);
      const metadata = published.map(({ slug, data, body }) => ({
        slug,
        title: data.title ?? slug,
        seoTitle: data.seoTitle ?? "",
        date: data.date,
        updated: data.updated,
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
              .map((relatedSlug) => relatedSlug.trim())
              .filter(Boolean)
          : [],
        readingMinutes: Math.max(
          1,
          Math.round(body.trim().split(/\s+/).filter(Boolean).length / 200),
        ),
      }));
      const loaders = published
        .map(
          (post) =>
            `${JSON.stringify(post.slug)}: () => import(${JSON.stringify(`/src/content/blog/${post.file}?raw`)}).then((module) => module.default)`,
        )
        .join(",\n");
      return `export const postMetadata = ${JSON.stringify(metadata)};\nexport const postLoaders = {\n${loaders}\n};\n`;
    },
    generateBundle(_options, bundle) {
      const posts: Record<string, string> = {};
      let sharedMetadataFile = "";
      for (const output of Object.values(bundle)) {
        if (output.type !== "chunk") continue;
        const moduleIds = Object.keys(output.modules);
        if (moduleIds.includes(resolvedVirtualPostsId)) sharedMetadataFile = output.fileName;
        for (const moduleId of moduleIds) {
          const normalized = moduleId.replace(/\\/g, "/");
          const match = /\/src\/content\/blog\/([^/?]+)\.md\?raw(?:&|$)/.exec(normalized);
          if (match) posts[match[1]] = output.fileName;
        }
      }

      const missing = publishedSlugs.filter((slug) => !posts[slug]);
      if (!sharedMetadataFile || missing.length) {
        this.error(
          `Editorial chunk manifest is incomplete: shared=${sharedMetadataFile || "missing"}, bodies=${publishedSlugs.length - missing.length}/${publishedSlugs.length}.`,
        );
      }
      this.emitFile({
        type: "asset",
        fileName: "editorial-assets.json",
        source: `${JSON.stringify(
          {
            publicationDate,
            sharedMetadataFile,
            posts,
          },
          null,
          2,
        )}\n`,
      });
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [editorialPostsPlugin(), react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
