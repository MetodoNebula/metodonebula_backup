import fs from "node:fs";
import path from "node:path";

export const EDITORIAL_TIME_ZONE = "Europe/Madrid";

export function dateInTimeZone(date = new Date(), timeZone = EDITORIAL_TIME_ZONE) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function isIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function resolvePublicationDate(environment = process.env) {
  const configured = environment.NEBULA_BUILD_DATE || environment.VITE_NEBULA_BUILD_DATE;
  const publicationDate = configured || dateInTimeZone();
  if (!isIsoDate(publicationDate)) {
    throw new Error(
      `NEBULA_BUILD_DATE must use YYYY-MM-DD and represent a real date; received "${publicationDate}".`,
    );
  }
  return publicationDate;
}

export function parseFrontmatter(raw) {
  const match = /^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?/.exec(raw);
  if (!match) return { data: {}, body: raw.trim() };

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const index = line.indexOf(":");
    if (index === -1) continue;
    const key = line.slice(0, index).trim();
    let value = line.slice(index + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) data[key] = value;
  }
  return { data, body: raw.slice(match[0].length).trim() };
}

function validatePostDates(file, data) {
  const relativeFile = file.replace(/\\/g, "/");
  const date = data.date ?? "";
  const updated = data.updated ?? date;
  if (!isIsoDate(date)) {
    throw new Error(`${relativeFile}: frontmatter date must be a real YYYY-MM-DD date.`);
  }
  if (!isIsoDate(updated)) {
    throw new Error(`${relativeFile}: frontmatter updated must be a real YYYY-MM-DD date.`);
  }
  if (updated < date) {
    throw new Error(`${relativeFile}: updated (${updated}) cannot be earlier than date (${date}).`);
  }
  return { date, updated };
}

export function loadEditorialPosts(root, { publicationDate = resolvePublicationDate() } = {}) {
  if (!isIsoDate(publicationDate)) {
    throw new Error(
      `publicationDate must be a real YYYY-MM-DD date; received "${publicationDate}".`,
    );
  }

  const directory = path.join(root, "src", "content", "blog");
  const posts = fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map((file) => {
      const absolutePath = path.join(directory, file);
      const raw = fs.readFileSync(absolutePath, "utf8");
      const { data, body } = parseFrontmatter(raw);
      const dates = validatePostDates(path.relative(root, absolutePath), data);
      return {
        file,
        absolutePath,
        slug: file.replace(/\.md$/, ""),
        data: { ...data, ...dates },
        body,
      };
    });

  return {
    publicationDate,
    published: posts.filter((post) => post.data.date <= publicationDate),
    scheduled: posts.filter((post) => post.data.date > publicationDate),
  };
}
