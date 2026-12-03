/**
 * The pair rotation (interim: 9 live majors + 6 wave-1 long-tail entries).
 * Order follows catalog popularity (most popular first). When live
 * discovery unlocks the long tail, this will be replaced by a
 * curated "known → unknown" rotation per the owner's decision.
 * Amounts are set to clear provider floors (measured minima + headroom).
 */
export const WINDOW_MS = 2 * 60 * 60 * 1000; // 2 hours

export const ROTATION = [
  // Nine live majors (2026-10-28)
  { asset: "USDT", amount: "100" },
  { asset: "BTC",  amount: "0.05" },
  { asset: "ETH",  amount: "0.2" },
  { asset: "TON",  amount: "50" },
  { asset: "SOL",  amount: "10" },
  { asset: "XRP",  amount: "1000" },
  { asset: "BNB",  amount: "1" },
  { asset: "USDC", amount: "100" },
  { asset: "TRX",  amount: "10000" },
  // Six wave-1 long-tail entries (MP-IMP-013) — order per the accepted plan table
  // (marketing/content-plan.md §2 rows 10-15, DOGE, ADA, AVAX, LINK, NOT, PEPE);
  // corrected 2026-12-03 against the order shipped in 89512ee.
  { asset: "DOGE", amount: "500" },
  { asset: "ADA",  amount: "100" },
  { asset: "AVAX", amount: "2" },
  { asset: "LINK", amount: "10" },
  { asset: "NOT",  amount: "50000" },
  { asset: "PEPE", amount: "5000000" },
];

export function windowOf(nowMs = Date.now()) {
  return Math.floor(nowMs / WINDOW_MS);
}

export function pairsForWindow(window, rotation = ROTATION) {
  const index = ((window % rotation.length) + rotation.length) % rotation.length;
  return [rotation[index]];
}

export function pairKey(pair) {
  return `${String(pair.asset).toUpperCase()}-${String(pair.amount)}`;
}
