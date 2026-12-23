export type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
};

/**
 * Aneslia storage compatibility.
 * Reads the new Aneslia key first. If it is missing, reads the legacy Athena key and copies
 * the value to the new key when that write succeeds. The legacy key is kept (not deleted)
 * so an interrupted migration never loses data. Idempotent.
 */
export function readMigratedStorage(
  storage: StorageLike | null | undefined,
  key: string,
  legacyKey: string
): string | null {
  if (!storage || typeof storage.getItem !== "function") return null;
  try {
    const current = storage.getItem(key);
    if (current !== null) return current;
    const legacy = storage.getItem(legacyKey);
    if (legacy === null) return null;
    try { storage.setItem(key, legacy); } catch { /* keep legacy value if the write fails */ }
    return legacy;
  } catch {
    return null;
  }
}
