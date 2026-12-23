// Reusable QA smoke for the Aneslia namespace migration (P20).
// Runs against a local production server (default http://127.0.0.1:3199).
// Output: screenshots -> .artifacts/screenshots/namespace-smoke, report -> .artifacts/reports.
// Usage: node scripts/qa/browser-smoke.mjs [baseUrl]
import {firefox, chromium} from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE = process.argv[2] || "http://127.0.0.1:3199";
const SHOTS = path.resolve(".artifacts/screenshots/namespace-smoke");
const REPORTS = path.resolve(".artifacts/reports");
fs.mkdirSync(SHOTS, {recursive: true});
fs.mkdirSync(REPORTS, {recursive: true});

const VIEWPORTS = [
  {name: "320x568", width: 320, height: 568},
  {name: "390x844", width: 390, height: 844},
  {name: "768x1024", width: 768, height: 1024},
  {name: "1024x768", width: 1024, height: 768},
  {name: "1440x900", width: 1440, height: 900},
  {name: "1920x1080", width: 1920, height: 1080},
];
const ROUTES = [
  {path: "/", name: "home", allViewports: true, shot: true},
  {path: "/services/web-development/templates", name: "templates", allViewports: true, shot: true},
  {path: "/template-demos/auto-showroom", name: "template-auto-showroom", allViewports: true, shot: true},
  {path: "/services", name: "services", shot: false},
  {path: "/pricing", name: "pricing", shot: false},
  {path: "/projects", name: "projects", shot: false},
  {path: "/about", name: "about", shot: false},
  {path: "/contact", name: "contact", shot: true},
  {path: "/login", name: "login", shot: false},
  {path: "/signup", name: "signup", shot: false},
  {path: "/legal/privacy", name: "legal-privacy", shot: false},
];

const result = {started_at: new Date().toISOString(), base: BASE, browser: null, checks: [], api: {}, storage: [], console_errors: [], page_errors: [], failed_requests: [], notes: []};

async function launch() {
  for (const [name, type] of [["chromium", chromium], ["firefox", firefox]]) {
    try { const b = await type.launch({headless: true}); result.browser = name; return b; }
    catch (e) { result.notes.push(`${name} launch failed: ${String(e.message).split("\n")[0]}`); }
  }
  return null;
}

const browser = await launch();
if (!browser) {
  result.notes.push("No Playwright browser could be launched; browser smoke not executed.");
  fs.writeFileSync(path.join(REPORTS, "namespace-browser-smoke.json"), JSON.stringify(result, null, 1));
  console.log("BROWSER_UNAVAILABLE");
  process.exit(2);
}

try {
  const context = await browser.newContext({viewport: {width: 1440, height: 900}});
  const page = await context.newPage();
  page.on("console", m => { if (m.type() === "error") result.console_errors.push({url: page.url().replace(BASE, ""), text: m.text().slice(0, 300)}); });
  page.on("pageerror", e => result.page_errors.push({url: page.url().replace(BASE, ""), text: String(e.message).slice(0, 300)}));
  page.on("requestfailed", r => result.failed_requests.push({url: r.url().replace(BASE, ""), error: r.failure()?.errorText}));

  for (const route of ROUTES) {
    const vps = route.allViewports ? VIEWPORTS : [VIEWPORTS[4]];
    for (const vp of vps) {
      await page.setViewportSize({width: vp.width, height: vp.height});
      let status = 0, error = null;
      try {
        const resp = await page.goto(BASE + route.path, {waitUntil: "domcontentloaded", timeout: 120000});
        status = resp ? resp.status() : 0;
        await page.waitForTimeout(1200);
      } catch (e) { error = String(e.message).split("\n")[0]; }
      const info = await page.evaluate(() => ({
        title: document.title,
        lang: document.documentElement.lang,
        dataLang: document.documentElement.dataset.anesliaLanguage || null,
        legacyDataLang: document.documentElement.dataset.athenaLanguage || null,
        headerClass: !!document.querySelector(".aneslia-header"),
        headerPosition: document.querySelector(".aneslia-header") ? getComputedStyle(document.querySelector(".aneslia-header")).position : null,
        legacyHeader: !!document.querySelector(".athena-header"),
        footerClass: !!document.querySelector(".aneslia-footer"),
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
      })).catch(() => null);
      const check = {route: route.path, name: route.name, viewport: vp.name, status, ok: status > 0 && status < 400 && !error, error, info};
      result.checks.push(check);
      if (route.shot && ["320x568", "390x844", "1440x900", "1920x1080"].includes(vp.name)) {
        const shot = path.join(SHOTS, `${route.name}-${vp.name}.png`);
        try { await page.screenshot({path: shot, fullPage: false, timeout: 30000}); } catch { result.notes.push(`screenshot failed: ${shot}`); }
      }
    }
  }

  // Storage migration: legacy key only -> value is read and copied to the new key.
  const legacyCtx = await browser.newContext();
  await legacyCtx.addInitScript(() => { try { localStorage.setItem("athena-studio-language", "en"); } catch {} });
  const legacyPage = await legacyCtx.newPage();
  await legacyPage.goto(BASE + "/", {waitUntil: "load", timeout: 60000});
  await legacyPage.waitForTimeout(1500);
  const legacy = await legacyPage.evaluate(() => ({
    lang: document.documentElement.lang,
    newKey: localStorage.getItem("aneslia-studio-language"),
    oldKey: localStorage.getItem("athena-studio-language"),
  }));
  result.storage.push({case: "legacy athena-studio-language=en only", ...legacy});
  await legacyCtx.close();

  // Fresh visitor: default Vietnamese, no legacy data.
  const freshCtx = await browser.newContext();
  const freshPage = await freshCtx.newPage();
  await freshPage.goto(BASE + "/", {waitUntil: "load", timeout: 60000});
  await freshPage.waitForTimeout(800);
  const fresh = await freshPage.evaluate(() => ({lang: document.documentElement.lang, newKey: localStorage.getItem("aneslia-studio-language"), oldKey: localStorage.getItem("athena-studio-language")}));
  result.storage.push({case: "fresh visitor", ...fresh});
  await freshCtx.close();

  // API compatibility: both namespaces must answer identically.
  for (const p of ["/api/aneslia/workspaces", "/api/athena/workspaces"]) {
    const r = await page.request.get(BASE + p);
    result.api[p] = {status: r.status(), cacheControl: r.headers()["cache-control"], body: await r.text()};
  }
  await context.close();
} finally {
  await browser.close();
}

const failedChecks = result.checks.filter(c => !c.ok);
const home1440 = result.checks.find(c => c.name === "home" && c.viewport === "1440x900");
result.summary = {
  checks: result.checks.length,
  failed_checks: failedChecks.length,
  console_errors: result.console_errors.length,
  page_errors: result.page_errors.length,
  failed_requests: result.failed_requests.length,
  home_header_ok: !!(home1440 && home1440.info && home1440.info.headerClass && home1440.info.headerPosition === "sticky" && !home1440.info.legacyHeader),
  api_status_equal: result.api["/api/aneslia/workspaces"]?.status === result.api["/api/athena/workspaces"]?.status,
  api_body_equal: result.api["/api/aneslia/workspaces"]?.body === result.api["/api/athena/workspaces"]?.body,
  storage_legacy_migrated: result.storage[0]?.lang === "en" && result.storage[0]?.newKey === "en",
  fresh_default_vi: result.storage[1]?.lang === "vi",
};
fs.writeFileSync(path.join(REPORTS, "namespace-browser-smoke.json"), JSON.stringify(result, null, 1));
console.log("BROWSER", result.browser);
console.log("SUMMARY", JSON.stringify(result.summary));
for (const c of result.checks) console.log(`${c.ok ? "OK  " : "FAIL"} ${c.viewport.padEnd(9)} ${String(c.status).padEnd(4)} ${c.name}${c.error ? " :: " + c.error : ""}${c.info ? ` header=${c.info.headerClass}/${c.info.headerPosition} overflowX=${c.info.overflowX} lang=${c.info.lang}/${c.info.dataLang} legacyHeader=${c.info.legacyHeader}` : ""}`);
console.log("STORAGE", JSON.stringify(result.storage));
console.log("API", JSON.stringify(Object.fromEntries(Object.entries(result.api).map(([k, v]) => [k, {status: v.status, cacheControl: v.cacheControl, body: v.body.slice(0, 80)}]))));
if (result.console_errors.length) console.log("CONSOLE_ERRORS", JSON.stringify(result.console_errors.slice(0, 10)));
if (result.page_errors.length) console.log("PAGE_ERRORS", JSON.stringify(result.page_errors.slice(0, 10)));
if (result.failed_requests.length) console.log("FAILED_REQUESTS", JSON.stringify(result.failed_requests.slice(0, 10)));
if (result.notes.length) console.log("NOTES", result.notes.join(" | "));
