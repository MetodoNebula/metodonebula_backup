import katex from "katex";
import { type ReactNode } from "react";
import "katex/dist/katex.min.css";

/**
 * Minimal Markdown renderer tuned for blog prose. It returns
 * styled React elements and supports the common
 * constructs used when writing posts: headings, paragraphs, bold/italic,
 * inline code, links, images, ordered/unordered lists, blockquotes, code
 * fences and horizontal rules.
 */

const INLINE_PATTERN_SOURCE =
  String.raw`(\\\([\s\S]+?\\\))|(\$[^$\n]+\$)|(!\[[^\]]*\]\([^)]+\))|(\[[^\]]+\]\([^)]+\))|(` +
  String.raw`[^` + "`" + String.raw`]+` + "`" + String.raw`)|(\*\*[^*]+\*\*)|(__[^_]+__)|(\*[^*]+\*)|(_[^_]+_)`;

function renderKatex(tex: string, displayMode = false): string {
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

function MathMarkup({ tex, displayMode = false }: { tex: string; displayMode?: boolean }) {
  const html = renderKatex(tex, displayMode);
  if (displayMode) {
    return (
      <div
        role="group"
        aria-label={`Fórmula matemática: ${tex}`}
        className="nebula-math my-7 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5 text-center"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <span
      className="mx-0.5 whitespace-nowrap align-baseline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function isLatexGraph(src: string): boolean {
  return src.startsWith("/assets/latex/") && src.endsWith(".svg");
}

const LATEX_GRAPH_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/assets/latex/area-between-curves.svg": { width: 720, height: 420 },
  "/assets/latex/derivative-tangent.svg": { width: 202, height: 126 },
  "/assets/latex/diagrama-caja-rango-eso.svg": { width: 960, height: 350 },
  "/assets/latex/double-integral-region.svg": { width: 1040, height: 480 },
  "/assets/latex/gradient-level-curves.svg": { width: 720, height: 420 },
  "/assets/latex/gravitacion-fuerzas-tierra-eso.svg": { width: 920, height: 400 },
  "/assets/latex/frecuencias-absoluta-relativa-eso.svg": { width: 920, height: 480 },
  "/assets/latex/implicit-circle-tangent.svg": { width: 720, height: 420 },
  "/assets/latex/integral-area.svg": { width: 198, height: 120 },
  "/assets/latex/jacobian-coordinate-transform.svg": { width: 860, height: 420 },
  "/assets/latex/learning-cycle.svg": { width: 1000, height: 487 },
  "/assets/latex/mole-map.svg": { width: 1100, height: 299 },
  "/assets/latex/circuits-series-parallel.svg": { width: 1100, height: 425 },
  "/assets/latex/bonding-particles.svg": { width: 1100, height: 355 },
  "/assets/latex/forces-free-body.svg": { width: 900, height: 460 },
  "/assets/latex/wave-anatomy.svg": { width: 1000, height: 504 },
  "/assets/latex/equilibrium-shift.svg": { width: 1000, height: 443 },
  "/assets/latex/vectors-planes.svg": { width: 1000, height: 458 },
  "/assets/latex/linear-programming.svg": { width: 900, height: 612 },
  "/assets/latex/titration-curve.svg": { width: 1000, height: 640 },
  "/assets/latex/equations-balance.svg": { width: 900, height: 515 },
  "/assets/latex/function-study.svg": { width: 1000, height: 520 },
  "/assets/latex/normal-distribution.svg": { width: 1100, height: 250 },
  "/assets/latex/electromagnetism-path.svg": { width: 1000, height: 425 },
  "/assets/latex/probability-tree.svg": { width: 900, height: 843 },
  "/assets/latex/energy-flow.svg": { width: 1100, height: 298 },
  "/assets/latex/galvanic-cell.svg": { width: 1100, height: 652 },
  "/assets/latex/compound-growth.svg": { width: 1100, height: 470 },
  "/assets/latex/bearing-triangle.svg": { width: 1100, height: 515 },
  "/assets/latex/satellite-orbit.svg": { width: 1100, height: 390 },
  "/assets/latex/stoichiometry-chain.svg": { width: 1100, height: 272 },
  "/assets/latex/electrolysis-cell.svg": { width: 1000, height: 508 },
  "/assets/latex/rank-decision.svg": { width: 1100, height: 416 },
  "/assets/latex/buoyancy-density.svg": { width: 1000, height: 508 },
  "/assets/latex/histogram-density.svg": { width: 1100, height: 458 },
  "/assets/latex/organic-reaction-map.svg": { width: 900, height: 638 },
  "/assets/latex/triangle-strategy.svg": { width: 1100, height: 443 },
  "/assets/latex/half-life-curve.svg": { width: 1100, height: 464 },
  "/assets/latex/matrix-method-map.svg": { width: 1000, height: 537 },
  "/assets/latex/separation-method-map.svg": { width: 900, height: 684 },
  "/assets/latex/multivariable-extrema-contours.svg": { width: 1080, height: 440 },
  "/assets/latex/cuartiles-datos-ordenados-eso.svg": { width: 960, height: 400 },
  "/assets/latex/media-mediana-moda-eso.svg": { width: 960, height: 470 },
  "/assets/latex/mru-posicion-tiempo-eso.svg": { width: 920, height: 400 },
  "/assets/latex/mrua-velocidad-tiempo-eso.svg": { width: 920, height: 400 },
  "/assets/latex/quadratic-optimization.svg": { width: 228, height: 224 },
};

function MarkdownImage({ src, alt }: { src: string; alt: string }) {
  const dimensions =
    LATEX_GRAPH_DIMENSIONS[src] ?? LATEX_GRAPH_DIMENSIONS[src.replace(/-en\.svg$/, ".svg")];
  if (isLatexGraph(src)) {
    return (
      <figure
        data-graph="latex"
        className="mx-auto my-8 max-w-2xl rounded-2xl border border-white/10 bg-white p-4 shadow-[0_10px_40px_-10px_oklch(0.62_0.22_265/0.35)]"
      >
        <img
          src={src}
          alt={alt}
          width={dimensions?.width}
          height={dimensions?.height}
          loading="lazy"
          className="mx-auto max-h-[420px] w-full object-contain"
        />
        {alt && (
          <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-700">
            {alt}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="my-6 w-full rounded-2xl border border-white/10"
    />
  );
}

function renderInline(text: string): ReactNode[] {
  const inlinePattern = new RegExp(INLINE_PATTERN_SOURCE, "g");
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let i = 0;
  let match: RegExpExecArray | null;

  while ((match = inlinePattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (token.startsWith("\\(")) {
      nodes.push(<MathMarkup key={i} tex={token.slice(2, -2)} />);
    } else if (token.startsWith("$")) {
      nodes.push(<MathMarkup key={i} tex={token.slice(1, -1)} />);
    } else if (token.startsWith("![")) {
      const parts = /!\[([^\]]*)\]\(([^)]+)\)/.exec(token)!;
      nodes.push(<MarkdownImage key={i} src={parts[2]} alt={parts[1]} />);
    } else if (token.startsWith("[")) {
      const parts = /\[([^\]]+)\]\(([^)]+)\)/.exec(token)!;
      const href = parts[2];
      const external = /^https?:\/\//.test(href);
      nodes.push(
        <a
          key={i}
          href={href}
          className="font-medium text-link underline underline-offset-4 transition-colors hover:text-link"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {parts[1]}
        </a>,
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code
          key={i}
          className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**") || token.startsWith("__")) {
      nodes.push(
        <strong key={i} className="font-semibold text-foreground">
          {renderInline(token.slice(2, -2))}
        </strong>,
      );
    } else {
      nodes.push(<em key={i}>{renderInline(token.slice(1, -1))}</em>);
    }

    lastIndex = inlinePattern.lastIndex;
    i++;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

const isBlank = (line: string) => line.trim() === "";
const isHeading = (line: string) => /^#{1,6}\s+/.test(line);
const isFence = (line: string) => /^(\`\`\`|~~~)/.test(line.trim());
const getFenceLanguage = (line: string) =>
  /^(\`\`\`|~~~)\s*([A-Za-z0-9+_.#-]*)/.exec(line.trim())?.[2].toLowerCase() ?? "";
const getCodeLabel = (language: string) => {
  const labels: Record<string, string> = {
    c: "C",
    cpp: "C++",
    cxx: "C++",
    matlab: "MATLAB",
    maxima: "Maxima",
    output: "Salida comprobada",
    r: "R",
    sql: "SQL",
    text: "Salida",
  };
  return labels[language] ?? (language ? language.toUpperCase() : "Código");
};
const isQuote = (line: string) => line.trim().startsWith(">");
const isUl = (line: string) => /^\s*[-*]\s+/.test(line);
const isOl = (line: string) => /^\s*\d+\.\s+/.test(line);
const isRule = (line: string) => /^(-{3,}|\*{3,}|_{3,})$/.test(line.trim());
const isTableStart = (lines: string[], index: number) =>
  /^\s*\|.+\|\s*$/.test(lines[index] ?? "") &&
  /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(lines[index + 1] ?? "");

function tableCells(line: string) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());
}

function headingId(text: string): string {
  return text
    .replace(/[*_`]/g, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseBlocks(md: string): ReactNode[] {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (isBlank(line)) {
      i++;
      continue;
    }

    // Keep a display formula as its own block even if an author prefixes it
    // with a short marker such as "(a)".
    const inlineDisplayMath = /^(.*?)\$\$([\s\S]+?)\$\$(.*?)$/.exec(line);
    if (inlineDisplayMath && (inlineDisplayMath[1].trim() || inlineDisplayMath[3].trim())) {
      if (inlineDisplayMath[1].trim()) {
        out.push(
          <p key={key++} className="my-5 leading-relaxed text-foreground/85">
            {renderInline(inlineDisplayMath[1].trim())}
          </p>,
        );
      }
      out.push(<MathMarkup key={key++} tex={inlineDisplayMath[2].trim()} displayMode />);
      if (inlineDisplayMath[3].trim()) {
        out.push(
          <p key={key++} className="my-5 leading-relaxed text-foreground/85">
            {renderInline(inlineDisplayMath[3].trim())}
          </p>,
        );
      }
      i++;
      continue;
    }

    if (line.trim().startsWith("$$") || line.trim().startsWith("\\[")) {
      const opener = line.trim().startsWith("$$") ? "$$" : "\\[";
      const closer = opener === "$$" ? "$$" : "\\]";
      const math: string[] = [];
      let current = line.trim().slice(opener.length);
      if (current.endsWith(closer) && current.length > closer.length) {
        math.push(current.slice(0, -closer.length));
        i++;
      } else {
        if (current) math.push(current);
        i++;
        while (i < lines.length) {
          current = lines[i].trim();
          if (current.endsWith(closer)) {
            math.push(current.slice(0, -closer.length));
            i++;
            break;
          }
          math.push(lines[i]);
          i++;
        }
      }
      out.push(<MathMarkup key={key++} tex={math.join("\n").trim()} displayMode />);
      continue;
    }

    const image = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/.exec(line.trim());
    if (image) {
      out.push(<MarkdownImage key={key++} src={image[2]} alt={image[1]} />);
      i++;
      continue;
    }

    if (isFence(line)) {
      const language = getFenceLanguage(line);
      const label = getCodeLabel(language);
      const isOutput = language === "output" || language === "text";
      const code: string[] = [];
      i++;
      while (i < lines.length && !isFence(lines[i])) {
        code.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      out.push(
        <section
          key={key++}
          aria-label={label}
          className="my-7 w-full max-w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40"
        >
          <div
            className={`flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase ${
              isOutput ? "bg-emerald-400/10 text-emerald-200" : "bg-white/[0.035] text-link"
            }`}
          >
            <span>{label}</span>
            <span className="hidden text-[0.65rem] font-medium tracking-[0.08em] text-muted-foreground sm:inline">
              Desplaza para leer
            </span>
          </div>
          <pre
            tabIndex={0}
            className="max-h-[34rem] max-w-full overflow-auto p-5 text-[0.82rem] leading-relaxed focus:outline-none focus:ring-2 focus:ring-action/50 sm:text-sm"
          >
            <code className="block w-max min-w-full whitespace-pre font-mono text-foreground/90">
              {code.join("\n")}
            </code>
          </pre>
        </section>,
      );
      continue;
    }

    if (isTableStart(lines, i)) {
      const headers = tableCells(lines[i]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && /^\s*\|.+\|\s*$/.test(lines[i])) {
        rows.push(tableCells(lines[i]));
        i++;
      }
      out.push(
        <div
          key={key++}
          role="region"
          aria-label="Tabla de datos del artículo"
          tabIndex={0}
          className="my-7 max-w-full overflow-x-auto rounded-2xl border border-white/10 focus:outline-none"
        >
          <table className="w-full min-w-[620px] border-collapse text-left text-sm">
            <thead className="bg-white/[0.07]">
              <tr>
                {headers.map((header, index) => (
                  <th
                    key={index}
                    scope="col"
                    className="border-b border-white/10 px-4 py-3 font-semibold text-foreground"
                  >
                    {renderInline(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-white/8 last:border-0">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-3 align-top text-foreground/85">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const headingText = heading[2].trim();
      const content = renderInline(headingText);
      const id = headingId(headingText);
      if (level <= 2) {
        out.push(
          <h2
            key={key++}
            id={id}
            className="mt-12 mb-4 border-l-2 border-action pl-4 font-display text-2xl font-semibold nebula-heading-text md:text-3xl"
          >
            {content}
          </h2>,
        );
      } else if (level === 3) {
        out.push(
          <h3
            key={key++}
            id={id}
            className="mt-10 mb-3 font-display text-xl font-semibold nebula-subheading-text"
          >
            {content}
          </h3>,
        );
      } else {
        out.push(
          <h4
            key={key++}
            className="mt-8 mb-2 font-display text-lg font-semibold text-muted-foreground"
          >
            {content}
          </h4>,
        );
      }
      i++;
      continue;
    }

    if (isRule(line)) {
      out.push(<hr key={key++} className="my-10 border-white/10" />);
      i++;
      continue;
    }

    if (isQuote(line)) {
      const quote: string[] = [];
      while (i < lines.length && isQuote(lines[i])) {
        quote.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      out.push(
        <blockquote
          key={key++}
          className="my-6 border-l-2 border-action/70 bg-white/[0.02] py-2 pr-4 pl-5 text-foreground/80 italic"
        >
          {renderInline(quote.join(" "))}
        </blockquote>,
      );
      continue;
    }

    if (isUl(line)) {
      const items: string[] = [];
      while (i < lines.length && isUl(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i++;
      }
      out.push(
        <ul key={key++} className="my-5 space-y-2 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-foreground/85">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-action" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (isOl(line)) {
      const items: string[] = [];
      while (i < lines.length && isOl(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i++;
      }
      out.push(
        <ol key={key++} className="my-5 list-none space-y-2 pl-0">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-foreground/85">
              <span className="font-display text-sm font-semibold text-action">{idx + 1}.</span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph: gather consecutive lines until a blank line or a new block.
    const para: string[] = [];
    while (
      i < lines.length &&
      !isBlank(lines[i]) &&
      !isHeading(lines[i]) &&
      !isFence(lines[i]) &&
      !lines[i].trim().startsWith("$$") &&
      !lines[i].trim().startsWith("\\[") &&
      !isQuote(lines[i]) &&
      !isUl(lines[i]) &&
      !isOl(lines[i]) &&
      !isTableStart(lines, i) &&
      !isRule(lines[i])
    ) {
      para.push(lines[i]);
      i++;
    }
    out.push(
      <p key={key++} className="my-5 leading-relaxed text-foreground/85">
        {renderInline(para.join(" "))}
      </p>,
    );
  }

  return out;
}

export function MarkdownContent({ markdown }: { markdown: string }) {
  return <>{parseBlocks(markdown)}</>;
}
