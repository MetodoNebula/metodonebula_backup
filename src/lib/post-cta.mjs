/**
 * Resuelve el CTA de un artículo del blog según su nivel educativo.
 *
 * Antes todos los artículos en español apuntaban al Campus (GCSE/IB o
 * universidad). Para ESO y Bachillerato eso era un destino equivocado: el
 * Campus cubre exámenes internacionales y asignaturas de grado, no el temario
 * del instituto. Este módulo decide el destino a partir del slug y la
 * categoría, de modo que cada artículo lleve a la página comercial que le
 * corresponde.
 *
 * Es `.mjs` porque lo consumen tanto la app (src/routes/blog.tsx) como el
 * generador estático de Node (scripts/generate-static-site.mjs).
 */

function normalize(value) {
  return (value ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

const CAMPUS_INTERNATIONAL = {
  kind: "campus",
  path: "/campus/gcse-ib/",
  inlineHeading: "Practica este tema con una ruta estructurada en el Campus",
  inlineDescription:
    "Comprueba si tu asignatura está cubierta y combina teoría clara, ejemplos resueltos y práctica graduada según tu temario.",
  inlineLabel: "Explorar el Campus GCSE e IB",
  finalHeading: "¿Quieres convertir esta idea en puntos de examen?",
  finalDescription:
    "El campus de Método Nebula reúne teoría estructurada, ejercicios graduados y exámenes resueltos dentro de un plan adaptado a tu nivel, tu temario y tu fecha.",
  finalLabel: "Ver el Campus GCSE e IB",
};

const CAMPUS_UNIVERSITY = {
  kind: "campus",
  path: "/campus/universidad/",
  inlineHeading: "Practica este tema con una ruta estructurada en el Campus",
  inlineDescription:
    "Comprueba si tu asignatura está cubierta y combina teoría clara, ejemplos resueltos y práctica graduada según tu temario.",
  inlineLabel: "Comprobar mi asignatura",
  finalHeading: "¿Quieres convertir esta idea en puntos de examen?",
  finalDescription:
    "El campus de Método Nebula reúne teoría estructurada, ejercicios graduados y exámenes resueltos dentro de un plan adaptado a tu nivel, tu temario y tu fecha.",
  finalLabel: "Comprobar mi asignatura en el Campus",
};

const PAU = {
  kind: "service",
  path: "/clases-particulares/selectividad/",
  inlineHeading: "Prepara este contenido con un plan hasta la fecha del examen",
  inlineDescription:
    "La preparación de Selectividad se organiza con calendario inverso, bloques prioritarios y simulacros cronometrados, no con repasos sueltos.",
  inlineLabel: "Ver preparación de Selectividad",
  finalHeading: "¿Tienes la fecha de Selectividad en el calendario?",
  finalDescription:
    "Diagnóstico por asignatura, calendario inverso desde la fecha del examen, exámenes resueltos y simulacros cronometrados con revisión de errores.",
  finalLabel: "Ver preparación de Selectividad",
};

const MATES_ESO = {
  kind: "service",
  path: "/clases-particulares/matematicas-eso/",
  inlineHeading: "¿Este tema se te atraganta en clase?",
  inlineDescription:
    "En las clases de Matemáticas de ESO se trabaja sobre el temario real del instituto: se cierran las lagunas de cursos anteriores y se practica con ejercicios tipo examen.",
  inlineLabel: "Ver clases de Matemáticas de ESO",
  finalHeading: "¿Quieres convertir esto en puntos de examen?",
  finalDescription:
    "Clases particulares online de Matemáticas de ESO con diagnóstico inicial, trabajo sobre el libro y los exámenes de tu centro, y seguimiento del progreso.",
  finalLabel: "Ver clases de Matemáticas de ESO",
};

const FQ_ESO = {
  kind: "service",
  path: "/clases-particulares/fisica-quimica-eso/",
  inlineHeading: "¿Se te acumulan las fórmulas y las unidades?",
  inlineDescription:
    "En las clases de Física y Química de ESO se ordena primero el planteamiento —datos, esquema, unidades— y después la fórmula, que es donde se pierden los puntos.",
  inlineLabel: "Ver clases de Física y Química de ESO",
  finalHeading: "¿Quieres convertir esto en puntos de examen?",
  finalDescription:
    "Clases particulares online de Física y Química de ESO con diagnóstico inicial, problemas resueltos paso a paso y trabajo sobre los exámenes de tu centro.",
  finalLabel: "Ver clases de Física y Química de ESO",
};

const MATES_BACH = {
  kind: "service",
  path: "/clases-particulares/matematicas-bachillerato/",
  inlineHeading: "¿Entiendes la teoría y te bloqueas en el examen?",
  inlineDescription:
    "En las clases de Matemáticas de Bachillerato se cierra la base que condiciona el curso y se practica con ejercicios de examen, corrigiendo también la justificación escrita.",
  inlineLabel: "Ver clases de Matemáticas de Bachillerato",
  finalHeading: "¿Quieres convertir esto en puntos de examen?",
  finalDescription:
    "Clases particulares online de Matemáticas de 1º y 2º de Bachillerato, de Ciencias y de Ciencias Sociales, con diagnóstico inicial y práctica en formato de examen.",
  finalLabel: "Ver clases de Matemáticas de Bachillerato",
};

const FQ_BACH = {
  kind: "service",
  path: "/clases-particulares/fisica-quimica-bachillerato/",
  inlineHeading: "¿Sabes la teoría y no sabes qué modelo aplicar?",
  inlineDescription:
    "En las clases de Física y Química de Bachillerato se trabaja la construcción del modelo —hipótesis, signos, condiciones iniciales— antes que la fórmula.",
  inlineLabel: "Ver clases de Física y Química de Bachillerato",
  finalHeading: "¿Quieres convertir esto en puntos de examen?",
  finalDescription:
    "Clases particulares online de Física y Química de 1º y 2º de Bachillerato con diagnóstico inicial, problemas de examen resueltos y seguimiento hasta la evaluación.",
  finalLabel: "Ver clases de Física y Química de Bachillerato",
};

/**
 * @param {{slug?: string, category?: string, title?: string, language?: string}} post
 */
export function resolvePostCta(post = {}) {
  const slug = normalize(post.slug);
  const category = normalize(post.category);
  const title = normalize(post.title);

  const isInternational =
    category.includes("internacional") || /(^|-)(gcse|igcse|ib)(-|$)/.test(slug);
  if (post.language === "en" || isInternational) return CAMPUS_INTERNATIONAL;

  if (/(^|-)(pau|ebau|evau|selectividad)(-|$)/.test(slug) || category.includes("selectividad")) {
    return PAU;
  }

  const isBachillerato = /bachiller/.test(slug);
  const isEso = !isBachillerato && (/(^|-)eso(-|$)/.test(slug) || category === "eso");
  if (!isBachillerato && !isEso) return CAMPUS_UNIVERSITY;

  const isScience =
    category.includes("fisica") ||
    category.includes("quimica") ||
    /fisica|quimica/.test(`${slug} ${title}`);

  if (isBachillerato) return isScience ? FQ_BACH : MATES_BACH;
  return isScience ? FQ_ESO : MATES_ESO;
}

/** Evento de analítica correspondiente al destino resuelto. */
export function postCtaEvent(cta) {
  return cta.kind === "campus" ? "click_campus_from_post" : "click_level_cta_from_post";
}
