export type DiagnosisSource = "campus" | "service" | "article" | "hub" | "home";
export type DiagnosisLevel =
  | "universidad"
  | "gcse"
  | "ib"
  | "eso-bachillerato"
  | "pau"
  | "profesional";

export type DiagnosisContext = {
  source?: DiagnosisSource;
  level?: DiagnosisLevel;
  ref?: string;
  subject?: string;
  degree?: string;
  university?: string;
};

export function buildDiagnosisHref(input?: DiagnosisContext): string;
export function parseDiagnosisSearch(search?: string): DiagnosisContext;
export function pathReference(path?: string): string;
export function inferDiagnosisLevel(
  ...values: Array<string | undefined>
): DiagnosisLevel | undefined;
export const diagnosisLevelOptions: ReadonlyArray<readonly [DiagnosisLevel, string]>;
