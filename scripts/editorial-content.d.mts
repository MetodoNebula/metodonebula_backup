export const EDITORIAL_TIME_ZONE: "Europe/Madrid";

export type EditorialPost = {
  file: string;
  absolutePath: string;
  slug: string;
  data: Record<string, string> & { date: string; updated: string };
  body: string;
};

export function dateInTimeZone(date?: Date, timeZone?: string): string;
export function isIsoDate(value: string | undefined): boolean;
export function resolvePublicationDate(environment?: NodeJS.ProcessEnv): string;
export function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  body: string;
};
export function loadEditorialPosts(
  root: string,
  options?: { publicationDate?: string },
): {
  publicationDate: string;
  published: EditorialPost[];
  scheduled: EditorialPost[];
};
