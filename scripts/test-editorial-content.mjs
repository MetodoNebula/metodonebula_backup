import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { isIsoDate, loadEditorialPosts } from "./editorial-content.mjs";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "nebula-editorial-"));
const blogDirectory = path.join(root, "src", "content", "blog");
fs.mkdirSync(blogDirectory, { recursive: true });

function writePost(file, frontmatter) {
  fs.writeFileSync(
    path.join(blogDirectory, file),
    `---\n${frontmatter}\n---\n\nContenido de prueba.\n`,
  );
}

try {
  assert.equal(isIsoDate("2026-02-28"), true);
  assert.equal(isIsoDate("2026-02-30"), false);

  writePost("publicado.md", "title: Publicado\ndate: 2026-12-01\nupdated: 2026-12-01");
  writePost("programado.md", "title: Programado\ndate: 2026-12-02\nupdated: 2026-12-02");

  const catalog = loadEditorialPosts(root, { publicationDate: "2026-12-01" });
  assert.deepEqual(
    catalog.published.map((post) => post.slug),
    ["publicado"],
  );
  assert.deepEqual(
    catalog.scheduled.map((post) => post.slug),
    ["programado"],
  );

  writePost("fecha-invalida.md", "title: Fecha inválida\ndate: 2026-02-30");
  assert.throws(
    () => loadEditorialPosts(root, { publicationDate: "2026-12-01" }),
    /frontmatter date must be a real YYYY-MM-DD date/,
  );
  fs.rmSync(path.join(blogDirectory, "fecha-invalida.md"));

  writePost(
    "revision-invalida.md",
    "title: Revisión inválida\ndate: 2026-12-01\nupdated: 2026-11-30",
  );
  assert.throws(
    () => loadEditorialPosts(root, { publicationDate: "2026-12-01" }),
    /updated .* cannot be earlier than date/,
  );
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}

console.log("Editorial date tests passed.");
