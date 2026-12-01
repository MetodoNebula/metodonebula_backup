const SOURCES = new Set(["campus", "service", "article", "hub", "home"]);
const LEVELS = new Set(["universidad", "gcse", "ib", "eso-bachillerato", "pau", "profesional"]);
const REF_PATTERN = /^[a-z0-9][a-z0-9-]{0,95}$/;

function cleanAcademicValue(value, maxLength) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function buildDiagnosisHref(input = {}) {
  const source = SOURCES.has(input.source) ? input.source : "";
  if (!source) return "/contacto/";

  const params = new URLSearchParams({ source });
  if (LEVELS.has(input.level)) params.set("level", input.level);

  const ref = cleanAcademicValue(input.ref, 96);
  if (REF_PATTERN.test(ref)) params.set("ref", ref);

  const subject = cleanAcademicValue(input.subject, 120);
  if (subject) params.set("subject", subject);

  if (source === "campus") {
    const degree = cleanAcademicValue(input.degree, 120);
    const university = cleanAcademicValue(input.university, 120);
    if (degree) params.set("degree", degree);
    if (university) params.set("university", university);
  }

  return `/contacto/?${params.toString()}`;
}

export function parseDiagnosisSearch(search = "") {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const source = params.get("source") ?? "";
  if (!SOURCES.has(source)) return {};

  const level = params.get("level") ?? "";
  const ref = cleanAcademicValue(params.get("ref") ?? "", 96);
  const context = { source };

  if (LEVELS.has(level)) context.level = level;
  if (REF_PATTERN.test(ref)) context.ref = ref;

  const subject = cleanAcademicValue(params.get("subject") ?? "", 120);
  if (subject) context.subject = subject;

  if (source === "campus") {
    const degree = cleanAcademicValue(params.get("degree") ?? "", 120);
    const university = cleanAcademicValue(params.get("university") ?? "", 120);
    if (degree) context.degree = degree;
    if (university) context.university = university;
  }

  return context;
}

export function pathReference(path = "") {
  return (
    path
      .split(/[?#]/, 1)[0]
      .replace(/^\/+|\/+$/g, "")
      .split("/")
      .filter(Boolean)
      .pop() ?? ""
  );
}

export function inferDiagnosisLevel(...values) {
  const text = values
    .filter(Boolean)
    .join(" ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (/\b(?:i?gcse)\b/.test(text)) return "gcse";
  if (
    /bachillerato internacional|\binternational baccalaureate\b|(?:^|[-\s])ib(?:[-\s]|$)/.test(text)
  ) {
    return "ib";
  }
  if (/\b(?:pau|ebau|evau)\b|selectividad/.test(text)) return "pau";
  if (/\beso\b|bachillerato/.test(text)) return "eso-bachillerato";
  if (
    /universidad|universitario|ingenier|\bgrado\b|\bade\b|econometr|microeconom|algebra lineal|calculo|tf[gm]/.test(
      text,
    )
  ) {
    return "universidad";
  }
  if (/profesional|empleo|entrevista|career|it\b/.test(text)) return "profesional";
  return undefined;
}

export const diagnosisLevelOptions = [
  ["universidad", "Universidad"],
  ["gcse", "GCSE / IGCSE"],
  ["ib", "IB"],
  ["eso-bachillerato", "ESO / Bachillerato"],
  ["pau", "PAU / EBAU / EvAU"],
  ["profesional", "Formación profesional o técnica"],
];
