import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const SITE_URL = "https://metodonebula.es";
const DEBUG_PORT = 14000 + Math.floor(Math.random() * 1000);
const failures = [];
const a11yOnly = process.argv.includes("--a11y-only");

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  path.join(process.env.LOCALAPPDATA || "", "Google/Chrome/Application/chrome.exe"),
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);
const chromePath = chromeCandidates.find((candidate) => fs.existsSync(candidate));

if (!chromePath) throw new Error("No Chrome or Edge executable found for browser SEO audit.");

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".ttf": "font/ttf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

function serveDist() {
  return http.createServer((request, response) => {
    const url = new URL(request.url || "/", "http://127.0.0.1");
    const relative = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    let filePath = path.resolve(DIST, relative);
    if (filePath !== DIST && !filePath.startsWith(`${DIST}${path.sep}`)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }
    if (url.pathname.endsWith("/")) filePath = path.join(filePath, "index.html");
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      response.end(fs.readFileSync(path.join(DIST, "404.html")));
      return;
    }
    response.writeHead(200, {
      "content-type":
        contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
    });
    response.end(fs.readFileSync(filePath));
  });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getJson(url, tries = 100) {
  let lastError;
  for (let index = 0; index < tries; index += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch (error) {
      lastError = error;
    }
    await wait(100);
  }
  throw lastError || new Error(`Timed out waiting for ${url}`);
}

function withTimeout(promise, ms, label) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`${label} timed out`)), ms)),
  ]);
}

let commandId = 0;

async function send(ws, method, params = {}) {
  const id = (commandId += 1);
  ws.send(JSON.stringify({ id, method, params }));
  return withTimeout(
    new Promise((resolve, reject) => {
      const onMessage = (event) => {
        const message = JSON.parse(event.data);
        if (message.id !== id) return;
        ws.removeEventListener("message", onMessage);
        if (message.error) reject(new Error(JSON.stringify(message.error)));
        else resolve(message.result || {});
      };
      ws.addEventListener("message", onMessage);
    }),
    15000,
    method,
  );
}

function waitForLoad(ws) {
  return withTimeout(
    new Promise((resolve) => {
      const onMessage = (event) => {
        const message = JSON.parse(event.data);
        if (message.method !== "Page.loadEventFired") return;
        ws.removeEventListener("message", onMessage);
        resolve();
      };
      ws.addEventListener("message", onMessage);
    }),
    20000,
    "Page.loadEventFired",
  );
}

async function pressKey(ws, key, code = key) {
  const virtualKeyCodes = { Enter: 13, Tab: 9, Escape: 27 };
  const windowsVirtualKeyCode = virtualKeyCodes[key] ?? 0;
  const shared = {
    key,
    code,
    windowsVirtualKeyCode,
    nativeVirtualKeyCode: windowsVirtualKeyCode,
  };
  await send(ws, "Input.dispatchKeyEvent", {
    type: "keyDown",
    ...shared,
    ...(key === "Enter" ? { text: "\r", unmodifiedText: "\r" } : {}),
  });
  await send(ws, "Input.dispatchKeyEvent", { type: "keyUp", ...shared });
}

const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1]).pathname,
);
let server;
let chrome;
let ws;

try {
  server = serveDist();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const sitePort = server.address().port;
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "nebula-browser-audit-"));
  chrome = spawn(
    chromePath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--remote-debugging-port=${DEBUG_PORT}`,
      `--user-data-dir=${profileDir}`,
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "ignore"] },
  );

  await getJson(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
  const targets = await getJson(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
  const target = targets.find((item) => item.type === "page") || targets[0];
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await withTimeout(
    new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve, { once: true });
      ws.addEventListener("error", reject, { once: true });
    }),
    10000,
    "WebSocket open",
  );

  await send(ws, "Page.enable");
  await send(ws, "Runtime.enable");
  await send(ws, "Log.enable");

  let activeRoute = "";
  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method === "Runtime.exceptionThrown") {
      failures.push(`${activeRoute}: ${message.params.exceptionDetails.text}`);
    }
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
      const text = message.params.args
        .map((argument) => argument.value || argument.description)
        .join(" ");
      failures.push(`${activeRoute}: console error ${text}`);
    }
    if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
      failures.push(`${activeRoute}: log error ${message.params.entry.text}`);
    }
  });

  for (const route of a11yOnly ? [] : routes) {
    activeRoute = route;
    const loaded = waitForLoad(ws);
    await send(ws, "Page.navigate", { url: `http://127.0.0.1:${sitePort}${route}` });
    await loaded;
    await wait(700);
    const result = await send(ws, "Runtime.evaluate", {
      expression: `({
        title: document.title,
        h1Count: document.querySelectorAll("h1").length,
        mainCount: document.querySelectorAll("main").length,
        canonical: document.querySelector('link[rel="canonical"]')?.href || "",
        robots: document.querySelector('meta[name="robots"]')?.content || "",
        bodyText: document.body.innerText.trim().length,
        brokenImages: Array.from(document.images)
          .filter((image) => image.complete && image.naturalWidth === 0)
          .map((image) => image.src)
      })`,
      returnByValue: true,
    });
    const page = result.result.value;
    const expectedCanonical = `${SITE_URL}${route}`;
    if (!page.title || page.h1Count !== 1 || page.mainCount !== 1 || page.bodyText < 100) {
      failures.push(
        `${route}: incomplete client render (title=${Boolean(page.title)}, h1=${page.h1Count}, main=${page.mainCount}, text=${page.bodyText})`,
      );
    }
    if (page.canonical !== expectedCanonical) {
      failures.push(`${route}: client canonical mismatch (${page.canonical})`);
    }
    if (/noindex/i.test(page.robots)) failures.push(`${route}: unexpected client noindex`);
    if (page.brokenImages.length) {
      failures.push(`${route}: broken client images ${page.brokenImages.join(", ")}`);
    }
  }

  activeRoute = "/contacto/ (context contract)";
  const contextualLoad = waitForLoad(ws);
  await send(ws, "Page.navigate", {
    url: `http://127.0.0.1:${sitePort}/contacto/?source=campus&level=universidad&subject=C%C3%A1lculo%20II&degree=Ingenier%C3%ADa%20Mec%C3%A1nica&university=Universidad%20de%20Alicante&email=student%40example.com`,
  });
  await contextualLoad;
  await wait(700);
  const contextualResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      level: document.querySelector('#diagnosis-level')?.value || '',
      subject: document.querySelector('#diagnosis-subject')?.value || '',
      degree: document.querySelector('#diagnosis-degree')?.value || '',
      university: document.querySelector('#diagnosis-university')?.value || '',
      message: document.querySelector('#diagnosis-message')?.textContent || '',
      bodyContainsIgnoredEmail: document.body.innerText.includes('student@example.com'),
      canonical: document.querySelector('link[rel="canonical"]')?.href || ''
    })`,
    returnByValue: true,
  });
  const contextual = contextualResult.result.value;
  if (
    contextual.level !== "universidad" ||
    contextual.subject !== "Cálculo II" ||
    contextual.degree !== "Ingeniería Mecánica" ||
    contextual.university !== "Universidad de Alicante" ||
    !contextual.message.includes("Asignatura o tema: Cálculo II") ||
    contextual.bodyContainsIgnoredEmail ||
    contextual.canonical !== `${SITE_URL}/contacto/`
  ) {
    failures.push(`/contacto/: contextual diagnosis state was not reconstructed safely`);
  }

  await send(ws, "Runtime.evaluate", {
    expression: `(() => {
      const input = document.querySelector('#diagnosis-goal');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'Convocatoria de enero');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`,
  });
  await wait(100);
  const localEditResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      message: document.querySelector('#diagnosis-message')?.textContent || '',
      search: window.location.search
    })`,
    returnByValue: true,
  });
  const localEdit = localEditResult.result.value;
  if (
    !localEdit.message.includes("Objetivo o convocatoria: Convocatoria de enero") ||
    localEdit.search.includes("Convocatoria") ||
    localEdit.search.includes("goal=")
  ) {
    failures.push(
      `/contacto/: local diagnosis edits leaked into the URL or message did not update`,
    );
  }

  activeRoute = "/contacto/ (keyboard order and copy status)";
  await send(ws, "Runtime.evaluate", {
    expression: `document.querySelector('#diagnosis-level').focus()`,
  });
  const expectedContactOrder = [
    "diagnosis-subject",
    "diagnosis-degree",
    "diagnosis-university",
    "diagnosis-goal",
    "diagnosis-date",
  ];
  for (const expectedId of expectedContactOrder) {
    await pressKey(ws, "Tab");
    const focusResult = await send(ws, "Runtime.evaluate", {
      expression: `({
        id: document.activeElement?.id || '',
        outline: getComputedStyle(document.activeElement).outlineStyle
      })`,
      returnByValue: true,
    });
    const focusState = focusResult.result.value;
    if (focusState.id !== expectedId || focusState.outline === "none") {
      failures.push(
        `/contacto/: keyboard order or visible focus failed at ${expectedId} (active=${focusState.id}, outline=${focusState.outline})`,
      );
      break;
    }
  }
  await send(ws, "Runtime.evaluate", {
    expression: `Array.from(document.querySelectorAll('button')).find((button) => button.textContent.includes('Copiar mensaje'))?.focus()`,
  });
  await pressKey(ws, "Enter");
  await wait(500);
  const copyStatusResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      text: document.querySelector('[role="status"][aria-live="polite"]')?.textContent.trim() || '',
      count: document.querySelectorAll('[role="status"][aria-live="polite"]').length
    })`,
    returnByValue: true,
  });
  if (!copyStatusResult.result.value.text || copyStatusResult.result.value.count < 1) {
    failures.push(`/contacto/: copy result is not announced through a polite status region`);
  }

  activeRoute = "/campus/universidad/ (mobile menu and keyboard search)";
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const campusLoad = waitForLoad(ws);
  await send(ws, "Page.navigate", {
    url: `http://127.0.0.1:${sitePort}/campus/universidad/`,
  });
  await campusLoad;
  await wait(700);
  await send(ws, "Runtime.evaluate", {
    expression: `document.querySelector('button[aria-controls="mobile-navigation"]').focus()`,
  });
  await pressKey(ws, "Enter");
  await wait(100);
  const openMenuResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      expanded: document.querySelector('button[aria-controls="mobile-navigation"]')?.getAttribute('aria-expanded'),
      activeInside: Boolean(document.activeElement?.closest('#mobile-navigation')),
      outline: getComputedStyle(document.activeElement).outlineStyle
    })`,
    returnByValue: true,
  });
  const openMenu = openMenuResult.result.value;
  if (openMenu.expanded !== "true" || !openMenu.activeInside || openMenu.outline === "none") {
    failures.push(
      `/campus/universidad/: mobile menu did not move visible focus inside (expanded=${openMenu.expanded}, inside=${openMenu.activeInside}, outline=${openMenu.outline})`,
    );
  }
  await pressKey(ws, "Escape");
  await wait(100);
  const closedMenuResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      expanded: document.querySelector('button[aria-controls="mobile-navigation"]')?.getAttribute('aria-expanded'),
      activeIsToggle: document.activeElement === document.querySelector('button[aria-controls="mobile-navigation"]')
    })`,
    returnByValue: true,
  });
  const closedMenu = closedMenuResult.result.value;
  if (closedMenu.expanded !== "false" || !closedMenu.activeIsToggle) {
    failures.push(`/campus/universidad/: Escape did not close the menu and restore focus`);
  }

  await send(ws, "Runtime.evaluate", {
    expression: `document.querySelector('#coverage-query').focus()`,
  });
  await send(ws, "Input.insertText", { text: "calculo" });
  await wait(150);
  await pressKey(ws, "Tab");
  const searchFocusResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      inResults: Boolean(document.activeElement?.closest('#coverage-results')),
      tag: document.activeElement?.tagName || '',
      outline: getComputedStyle(document.activeElement).outlineStyle,
      announcement: document.querySelector('#coverage-announcement')?.textContent.trim() || ''
    })`,
    returnByValue: true,
  });
  const searchFocus = searchFocusResult.result.value;
  if (
    !searchFocus.inResults ||
    searchFocus.tag !== "BUTTON" ||
    searchFocus.outline === "none" ||
    !/coincidencias disponibles/.test(searchFocus.announcement)
  ) {
    failures.push(
      `/campus/universidad/: search results are not reachable and announced by keyboard`,
    );
  }
  await pressKey(ws, "Enter");
  await wait(150);
  const selectedSubjectResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      announcement: document.querySelector('#coverage-announcement')?.textContent.trim() || '',
      heading: document.querySelector('#coverage-selection-heading')?.textContent.trim() || '',
      diagnosisHref: Array.from(document.querySelectorAll('a')).find((link) => link.textContent.includes('Solicitar revisión'))?.getAttribute('href') || ''
    })`,
    returnByValue: true,
  });
  const selectedSubject = selectedSubjectResult.result.value;
  if (
    !selectedSubject.announcement.startsWith("Asignatura seleccionada:") ||
    !selectedSubject.heading ||
    !selectedSubject.diagnosisHref.includes("source=campus") ||
    !selectedSubject.diagnosisHref.includes("subject=")
  ) {
    failures.push(
      `/campus/universidad/: keyboard selection did not update status and CTA context (announcement=${selectedSubject.announcement}, heading=${selectedSubject.heading}, href=${selectedSubject.diagnosisHref})`,
    );
  }

  await send(ws, "Runtime.evaluate", {
    expression: `(() => {
      const link = document.querySelector('a[href="/clases-particulares/ingenieria/"]');
      link.focus();
      return link === document.activeElement;
    })()`,
  });
  await pressKey(ws, "Enter");
  await wait(400);
  const navigationFocusResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      path: window.location.pathname,
      activeId: document.activeElement?.id || ''
    })`,
    returnByValue: true,
  });
  const navigationFocus = navigationFocusResult.result.value;
  if (
    navigationFocus.path !== "/clases-particulares/ingenieria/" ||
    navigationFocus.activeId !== "contenido"
  ) {
    failures.push(
      `/clases-particulares/ingenieria/: internal navigation did not focus main content (path=${navigationFocus.path}, active=${navigationFocus.activeId})`,
    );
  }

  const universityPilotRoute =
    "/clases-particulares/fundamentos-matematicos-ingenieria-aeroespacial-ua/";
  activeRoute = `${universityPilotRoute} (academic evidence)`;
  const universityPilotLoad = waitForLoad(ws);
  await send(ws, "Page.navigate", {
    url: `http://127.0.0.1:${sitePort}${universityPilotRoute}`,
  });
  await universityPilotLoad;
  await wait(700);
  const universityPilotResult = await send(ws, "Runtime.evaluate", {
    expression: `(() => {
      const evidence = document.querySelector('[data-academic-evidence="verified"]');
      const sources = Array.from(evidence?.querySelectorAll('a[href]') || []);
      const text = evidence?.textContent || '';
      const bodyText = document.body.textContent || '';
      return {
        evidenceCount: document.querySelectorAll('[data-academic-evidence="verified"]').length,
        sourceCount: sources.length,
        sourcesAreOfficialHttps: sources.every((link) => link.href.startsWith('https://cvnet.cpd.ua.es/')),
        hasAcademicYear: text.includes('2026–27'),
        hasSubjectCode: text.includes('33803'),
        hasCredits: text.includes('9 ECTS'),
        hasNoAffiliation: text.toLocaleLowerCase('es').includes('no está afiliado'),
        hasEvaluationDetail: bodyText.includes('47,5 %') && bodyText.includes('memorias de prácticas con Python')
      };
    })()`,
    returnByValue: true,
  });
  const universityPilot = universityPilotResult.result.value;
  if (
    universityPilot.evidenceCount !== 1 ||
    universityPilot.sourceCount !== 2 ||
    !universityPilot.sourcesAreOfficialHttps ||
    !universityPilot.hasAcademicYear ||
    !universityPilot.hasSubjectCode ||
    !universityPilot.hasCredits ||
    !universityPilot.hasNoAffiliation ||
    !universityPilot.hasEvaluationDetail
  ) {
    failures.push(
      `${universityPilotRoute}: official academic evidence is incomplete (${JSON.stringify(universityPilot)})`,
    );
  }

  for (const route of [
    "/campus/universidad/",
    "/contacto/?source=campus&level=universidad&subject=C%C3%A1lculo%20II",
    universityPilotRoute,
  ]) {
    activeRoute = `${route} (320px overflow)`;
    await send(ws, "Emulation.setDeviceMetricsOverride", {
      width: 320,
      height: 900,
      deviceScaleFactor: 1,
      mobile: true,
    });
    const mobileLoad = waitForLoad(ws);
    await send(ws, "Page.navigate", { url: `http://127.0.0.1:${sitePort}${route}` });
    await mobileLoad;
    await wait(700);
    const overflowResult = await send(ws, "Runtime.evaluate", {
      expression: `({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth
      })`,
      returnByValue: true,
    });
    const overflow = overflowResult.result.value;
    if (
      overflow.scrollWidth > overflow.clientWidth + 1 ||
      overflow.bodyScrollWidth > overflow.clientWidth + 1
    ) {
      failures.push(
        `${route}: horizontal overflow at 320px (${overflow.scrollWidth}/${overflow.bodyScrollWidth} > ${overflow.clientWidth})`,
      );
    }
  }

  await send(ws, "Emulation.clearDeviceMetricsOverride");

  activeRoute = "/contacto/ (skip link)";
  const skipLoad = waitForLoad(ws);
  await send(ws, "Page.navigate", { url: `http://127.0.0.1:${sitePort}/contacto/` });
  await skipLoad;
  await wait(700);
  await send(ws, "Runtime.evaluate", {
    expression: `document.activeElement?.blur()`,
  });
  await pressKey(ws, "Tab");
  const skipFocusResult = await send(ws, "Runtime.evaluate", {
    expression: `({
      isSkipLink: document.activeElement?.classList.contains('skip-link') || false,
      transform: getComputedStyle(document.activeElement).transform,
      outline: getComputedStyle(document.activeElement).outlineStyle
    })`,
    returnByValue: true,
  });
  const skipFocus = skipFocusResult.result.value;
  if (!skipFocus.isSkipLink || skipFocus.outline === "none") {
    failures.push(`/contacto/: skip link is not the first visible keyboard target`);
  }
  await pressKey(ws, "Enter");
  await wait(100);
  const skipTargetResult = await send(ws, "Runtime.evaluate", {
    expression: `document.activeElement?.id || ''`,
    returnByValue: true,
  });
  if (skipTargetResult.result.value !== "contenido") {
    failures.push(`/contacto/: skip link did not focus the main content`);
  }
} finally {
  ws?.close();
  if (chrome && !chrome.killed) chrome.kill();
  if (server) await new Promise((resolve) => server.close(resolve));
}

if (failures.length) {
  console.error("Browser SEO audit failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(
  a11yOnly
    ? "Browser accessibility audit passed for keyboard, focus and overflow scenarios."
    : `Browser SEO audit passed for ${routes.length} indexable URLs with no console errors, including accessibility scenarios.`,
);
