import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, existsSync} from "node:fs";
import {normalizeAnesliaEnv, resetEnvCompatWarnings} from "../lib/env-compat.mjs";
import {readMigratedStorage} from "../lib/storage-compat.ts";

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); },
  };
}

test("environment: ANESLIA_* alone is read without a deprecation warning", () => {
  resetEnvCompatWarnings();
  const warnings = [];
  const env = normalizeAnesliaEnv({ANESLIA_AI_PROVIDER: "mock"}, m => warnings.push(m));
  assert.equal(env.ANESLIA_AI_PROVIDER, "mock");
  assert.equal(warnings.length, 0);
});

test("environment: legacy ATHENA_* alone is copied to ANESLIA_* with a warning that never prints the value", () => {
  resetEnvCompatWarnings();
  const warnings = [];
  const env = normalizeAnesliaEnv({ATHENA_SMTP_PASSWORD: "super-secret-value"}, m => warnings.push(m));
  assert.equal(env.ANESLIA_SMTP_PASSWORD, "super-secret-value");
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /ATHENA_SMTP_PASSWORD/);
  assert.match(warnings[0], /ANESLIA_SMTP_PASSWORD/);
  assert.ok(!warnings[0].includes("super-secret-value"), "warning must not contain the value");
  // Idempotent: a second pass does not warn again and does not change the value.
  normalizeAnesliaEnv(env, m => warnings.push(m));
  assert.equal(warnings.length, 1);
});

test("environment: ANESLIA_* wins when both names exist", () => {
  resetEnvCompatWarnings();
  const env = normalizeAnesliaEnv({ATHENA_AI_PROVIDER: "old", ANESLIA_AI_PROVIDER: "new"}, () => {});
  assert.equal(env.ANESLIA_AI_PROVIDER, "new");
  assert.equal(env.ATHENA_AI_PROVIDER, "old");
});

test("environment: missing variables stay undefined and NEXT_PUBLIC_ legacy names are mapped", () => {
  resetEnvCompatWarnings();
  const env = normalizeAnesliaEnv({NEXT_PUBLIC_ATHENA_AUTH_ENABLED: "true"}, () => {});
  assert.equal(env.NEXT_PUBLIC_ANESLIA_AUTH_ENABLED, "true");
  assert.equal(env.ANESLIA_NOT_SET, undefined);
});

test("storage: new key wins, legacy key is migrated idempotently and never deleted", () => {
  const s = memoryStorage({"athena-studio-language": "en"});
  assert.equal(readMigratedStorage(s, "aneslia-studio-language", "athena-studio-language"), "en");
  assert.equal(s.getItem("aneslia-studio-language"), "en");
  assert.equal(s.getItem("athena-studio-language"), "en", "legacy key stays as a recovery copy");
  s.setItem("aneslia-studio-language", "vi");
  assert.equal(readMigratedStorage(s, "aneslia-studio-language", "athena-studio-language"), "vi", "newer value is not overwritten");
  // New user: nothing stored.
  assert.equal(readMigratedStorage(memoryStorage(), "aneslia-studio-language", "athena-studio-language"), null);
});

test("storage: read still works when writing the new key fails", () => {
  const legacy = memoryStorage({"athena-demo-cart-auto-showroom": "3"});
  const failing = {
    getItem: k => legacy.getItem(k),
    setItem() { throw new Error("quota"); },
  };
  assert.equal(readMigratedStorage(failing, "aneslia-demo-cart-auto-showroom", "athena-demo-cart-auto-showroom"), "3");
  assert.equal(legacy.getItem("aneslia-demo-cart-auto-showroom"), null);
});

test("storage: sessionStorage keys carry legacy fallbacks in the components", () => {
  const files = [
    ["components/i18n/AnesliaLanguageProvider.tsx", "athena-studio-language"],
    ["components/templates/TemplateLocaleBridge.tsx", "athena-studio-language"],
    ["components/templates/TemplateExperienceInfo.tsx", "athena-demo-info:"],
    ["components/templates/WorldSite.tsx", "athena-demo-cart-"],
    ["components/templates/TemplateEngagementPrompt.tsx", "athena-demo-interest-"],
    ["public/immersive/digital-creators/locale-bridge.js", "athena-studio-language"],
    ["public/aneslia-digital-demo-info.js", "athena-demo-info:digital-creators"],
    ["public/aneslia-qrio-demo-info.js", "athena-demo-info:saas-product"],
  ];
  for (const [file, legacy] of files) {
    const text = readFileSync(new URL("../" + file, import.meta.url), "utf8");
    assert.ok(text.includes(legacy), `${file} keeps a fallback read for ${legacy}`);
  }
});

test("api: /api/aneslia is official and /api/athena is a shared-handler alias", () => {
  assert.ok(existsSync(new URL("../app/api/aneslia/workspaces/route.ts", import.meta.url)));
  assert.ok(existsSync(new URL("../app/api/athena/workspaces/route.ts", import.meta.url)));
  const official = readFileSync(new URL("../app/api/aneslia/workspaces/route.ts", import.meta.url), "utf8");
  const alias = readFileSync(new URL("../app/api/athena/workspaces/route.ts", import.meta.url), "utf8");
  assert.match(official, /export async function GET\(/);
  assert.match(alias, /export \{GET\} from "@\/app\/api\/aneslia\/workspaces\/route"/);
  assert.ok(!/redirect/i.test(alias.replace(/\/\/.*$/gm, "")), "alias must not redirect");
  assert.match(alias, /export const runtime="nodejs"/);
  assert.match(alias, /export const dynamic="force-dynamic"/);
});

test("css and DOM namespace: Aneslia names are used in the live UI sources", () => {
  const globals = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.ok(globals.includes(".aneslia-header"));
  assert.ok(!/\.athena-/.test(globals), "no legacy .athena-* selectors remain in globals.css");
  assert.ok(globals.includes("animation:aneslia-entrance"), "keyframes renamed without changing timing");
  const provider = readFileSync(new URL("../components/i18n/AnesliaLanguageProvider.tsx", import.meta.url), "utf8");
  assert.ok(provider.includes("dataset.anesliaLanguage"));
  assert.ok(!provider.includes("dataset.athenaLanguage"));
  assert.ok(provider.includes('className="aneslia-language-switch" data-aneslia-no-translate'));
});
