/** Small pure helpers: expiry math, PHP/date formatting, digit sanitation, mock txn id. */

export function computeExpiry(validityDays: number, from: Date = new Date()): Date {
  const d = new Date(from);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + validityDays);
  return d;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatPHP(n: number): string {
  return "₱" + n.toLocaleString("en-PH");
}

/** Keep digits only, cap length. Safe on paste/overflow/non-digit input. */
export function sanitizeDigits(raw: string, max = 10): string {
  return (raw || "").replace(/\D/g, "").slice(0, max);
}

/** Mock transaction id like FP-2026062301847 (FP-YYYYMMDD + 5 digits). */
export function mockTxnId(seed: number = Date.now()): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}`;
  const tail = String(seed % 100000).padStart(5, "0");
  return `FP-${ymd}${tail}`;
}
