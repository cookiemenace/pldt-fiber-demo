/**
 * PLDT Home Fiber Prepaid — catalog & identifiers (single source of truth).
 * All values fabricated for the demo. Matrix verified complete: 3 speeds × 5 validities.
 */

export const SPEEDS = [50, 100, 300] as const;
export type Speed = (typeof SPEEDS)[number];

export const VALIDITIES = [1, 7, 15, 30, 365] as const;
export type Validity = (typeof VALIDITIES)[number];

/** PHP price grid keyed by [speed][validityDays]. */
export const PRICE_MATRIX: Record<Speed, Record<Validity, number>> = {
  50: { 1: 50, 7: 199, 15: 379, 30: 699, 365: 6999 },
  100: { 1: 99, 7: 379, 15: 549, 30: 999, 365: 9999 },
  300: { 1: 199, 7: 699, 15: 999, 30: 1499, 365: 14999 },
};

export function priceFor(speed: Speed, validity: Validity): number {
  return PRICE_MATRIX[speed][validity];
}

/** The load identifier: a strict 10-digit numeric account number. */
export const MOCK_ACCOUNT = "0298765432";

/** Canned modem serial used by the Tier-2 scan net + bundled label. */
export const CANNED_SERIAL = "HWTC4A7F2B91";

/**
 * Vendor serial formats: a 4-char prefix + 8 alphanumeric chars.
 *   Huawei HWTC········ · ZTE ZTEG········ · Nokia ALCL········
 * Anchored test (whole string) and a search variant (find within OCR text).
 */
const SERIAL_EXACT = /^(HWTC|ZTEG|ALCL)[0-9A-Z]{8}$/i;
export const SERIAL_SEARCH = /(HWTC|ZTEG|ALCL)[0-9A-Z]{8}/i;

export function isValidSerial(s: string): boolean {
  return SERIAL_EXACT.test(s.trim());
}

/**
 * MOCK resolution: serial → account is a fiction real PLDT would own via a backend
 * lookup. Any valid-format serial resolves to the one canned account. No real lookup.
 */
export function resolveSerialToAccount(serial: string): string | null {
  return isValidSerial(serial) ? MOCK_ACCOUNT : null;
}

export const VALIDITY_LABEL: Record<Validity, string> = {
  1: "1 Day",
  7: "7 Days",
  15: "15 Days",
  30: "30 Days",
  365: "365 Days",
};

/** Value-cue badges, matching the mockups (30d = Popular, 365d = Best Value). */
export const VALIDITY_BADGE: Partial<Record<Validity, "Popular" | "Best Value">> = {
  30: "Popular",
  365: "Best Value",
};

/** Per-day cost string, e.g. "28.43" for 199 / 7. */
export function perDay(price: number, validity: Validity): string {
  return (price / validity).toFixed(2);
}
