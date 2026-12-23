export function normalizeAnesliaEnv<T extends Record<string, string | undefined>>(
  env?: T,
  warn?: (message: string) => void
): T;
export function resetEnvCompatWarnings(): void;
