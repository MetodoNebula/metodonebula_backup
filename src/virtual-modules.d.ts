declare module "virtual:nebula-published-posts" {
  export type PublishedPostMetadata = {
    slug: string;
    title: string;
    seoTitle: string;
    date: string;
    updated: string;
    description: string;
    tag: string;
    category: string;
    image: string;
    language: "es" | "en";
    translation: string;
    relatedService: string;
    relatedPosts: string[];
    readingMinutes: number;
  };

  export const postMetadata: PublishedPostMetadata[];
  export const postLoaders: Record<string, () => Promise<string>>;
}
