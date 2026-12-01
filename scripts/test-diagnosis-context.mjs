import assert from "node:assert/strict";

import {
  buildDiagnosisHref,
  inferDiagnosisLevel,
  parseDiagnosisSearch,
  pathReference,
} from "../src/lib/diagnosis-context.mjs";

const campusHref = buildDiagnosisHref({
  source: "campus",
  level: "universidad",
  subject: "Cálculo II",
  degree: "Ingeniería Mecánica",
  university: "Universidad de Alicante",
});
assert.deepEqual(parseDiagnosisSearch(new URL(campusHref, "https://metodonebula.es").search), {
  source: "campus",
  level: "universidad",
  subject: "Cálculo II",
  degree: "Ingeniería Mecánica",
  university: "Universidad de Alicante",
});

assert.equal(
  buildDiagnosisHref({ source: "service", level: "universidad", ref: "calculo-universitario" }),
  "/contacto/?source=service&level=universidad&ref=calculo-universitario",
);
assert.deepEqual(
  parseDiagnosisSearch("?source=service&degree=No%20debe%20pasar&university=Tampoco"),
  { source: "service" },
);
assert.deepEqual(parseDiagnosisSearch("?source=invalid&subject=Texto"), {});
assert.equal(buildDiagnosisHref({ source: "invalid", subject: "Texto" }), "/contacto/");
assert.equal(pathReference("/clases-particulares/calculo-universitario/"), "calculo-universitario");
assert.equal(inferDiagnosisLevel("GCSE Maths revision"), "gcse");
assert.equal(inferDiagnosisLevel("Matemáticas IB"), "ib");
assert.equal(inferDiagnosisLevel("Cálculo para Ingeniería"), "universidad");

const sanitized = parseDiagnosisSearch(
  `?source=campus&subject=${encodeURIComponent("Álgebra\nLineal")}&email=student@example.com`,
);
assert.equal(sanitized.subject, "Álgebra Lineal");
assert.equal("email" in sanitized, false);

console.log("Diagnosis context contract passed.");
