// Aneslia environment compatibility layer.
// Official namespace: ANESLIA_* and NEXT_PUBLIC_ANESLIA_*.
// Legacy ATHENA_* / NEXT_PUBLIC_ATHENA_* names are copied to the official name when the
// official variable is missing, and a deprecation warning with the variable NAME (never the
// value) is printed once. An existing ANESLIA_* value always wins. Idempotent and safe to
// call from build configs, servers, scripts and tests.
const warned = new Set();

function defaultWarn(message) {
  try { console.warn(message); } catch { /* console may be unavailable */ }
}

export function normalizeAnesliaEnv(env = process.env, warn = defaultWarn) {
  if (!env || typeof env !== "object") return env;
  for (const key of Object.keys(env)) {
    let canonical = null;
    if (key.startsWith("NEXT_PUBLIC_ATHENA_")) canonical = "NEXT_PUBLIC_ANESLIA_" + key.slice(19);
    else if (key.startsWith("ATHENA_")) canonical = "ANESLIA_" + key.slice(7);
    if (!canonical) continue;
    if (env[key] === undefined) continue;
    if (env[canonical] === undefined) env[canonical] = env[key];
    if (!warned.has(key)) {
      warned.add(key);
      warn(`[aneslia] Deprecated environment variable ${key}. Rename it to ${canonical}.`);
    }
  }
  return env;
}

export function resetEnvCompatWarnings() {
  warned.clear();
}
