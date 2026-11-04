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
  // Six wave-1 long-tail entries (owner decision 2026-11-04, MP-IMP-013)
  { asset: "DOGE", amount: "500" },
  { asset: "NOT",  amount: "50000" },
  { asset: "ADA",  amount: "100" },
  { asset: "LINK", amount: "10" },
  { asset: "AVAX", amount: "2" },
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