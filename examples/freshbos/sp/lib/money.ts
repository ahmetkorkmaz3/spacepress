// Freshbos src/shared/business.ts
export function toMinor(amount: number | string | null | undefined, decimals: number = 2): number {
  const n = typeof amount === "string" ? Number(amount) : (amount ?? 0);
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 10 ** decimals);
}

/** Convert integer minor units back to a decimal number. */
export function fromMinor(minor: number, decimals: number = 2): number {
  return minor / 10 ** decimals;
}
