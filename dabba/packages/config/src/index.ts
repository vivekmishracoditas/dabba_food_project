/**
 * Typed environment access. SYS-004.
 *
 * Secrets are never read from files in the repository — only from the
 * process environment, populated by the platform's secret store.
 */

export class MissingConfigError extends Error {
  constructor(key: string) {
    super(`Required configuration "${key}" is not set`);
    this.name = "MissingConfigError";
  }
}

export class InvalidConfigError extends Error {
  constructor(key: string, reason: string) {
    super(`Configuration "${key}" is invalid: ${reason}`);
    this.name = "InvalidConfigError";
  }
}

export type Env = Record<string, string | undefined>;

export function requireString(env: Env, key: string): string {
  const raw = env[key];
  if (raw === undefined || raw === "") throw new MissingConfigError(key);
  return raw;
}

export function optionalString(env: Env, key: string, fallback: string): string {
  const raw = env[key];
  return raw === undefined || raw === "" ? fallback : raw;
}

/** A ratio in [0, 1], such as the allocation ceiling (D-21) or commission (D-20). */
export function requireRatio(env: Env, key: string): number {
  const raw = requireString(env, key);
  const value = Number(raw);
  if (!Number.isFinite(value)) throw new InvalidConfigError(key, `"${raw}" is not a number`);
  if (value < 0 || value > 1) throw new InvalidConfigError(key, `${value} is outside 0..1`);
  return value;
}

/** A local wall-clock time such as the 22:00 cut-off (D-15). Returns minutes past midnight. */
export function requireLocalTime(env: Env, key: string): number {
  const raw = requireString(env, key);
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(raw);
  if (!match) throw new InvalidConfigError(key, `"${raw}" is not a HH:MM local time`);
  return Number(match[1]) * 60 + Number(match[2]);
}
