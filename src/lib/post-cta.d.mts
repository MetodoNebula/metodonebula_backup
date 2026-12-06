export type PostCta = {
  kind: "campus" | "service";
  path: string;
  inlineHeading: string;
  inlineDescription: string;
  inlineLabel: string;
  finalHeading: string;
  finalDescription: string;
  finalLabel: string;
};

export function resolvePostCta(post?: {
  slug?: string;
  category?: string;
  title?: string;
  language?: string;
}): PostCta;

export function postCtaEvent(cta: PostCta): "click_campus_from_post" | "click_level_cta_from_post";
