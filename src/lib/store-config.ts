// Store configuration — owner-editable values.
export const STORE = {
  name: "treats by g",
  tagline: "Because everyone deserves a sweet moment",
  email: "contact@treatsbyg.com",
  pickupAddress: "500 W 30th Street, New York, NY 10001",
  deliveryFeeCents: 1000,
  deliveryMinimumCents: 2500, // after discounts, before delivery fee; delivery only
  leadTimeDays: 1, // earliest fulfillment = tomorrow (24h lead)
  // Dates the store is closed (holidays etc.), YYYY-MM-DD. Add as needed.
  blockedDates: ["2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"] as string[], // holiday travel Dec 23-Jan 2
  // Delivery ZIPs: Manhattan 100xx/101xx/102xx, Williamsburg, DUMBO.
  deliveryZips: new Set([
    "11211", "11222", "11206", // Williamsburg / Greenpoint edge
    "11201", // DUMBO / Brooklyn Heights
  ]),
};

export function isDeliveryZip(zip: string): boolean {
  const z = zip.trim();
  if (!/^\d{5}$/.test(z)) return false;
  if (STORE.deliveryZips.has(z)) return true;
  const n = Number(z);
  return n >= 10001 && n <= 10282; // Manhattan
}

export function earliestDateISO(now = new Date()): string {
  const d = new Date(now);
  d.setDate(d.getDate() + STORE.leadTimeDays);
  return d.toISOString().slice(0, 10);
}

export function isValidFulfillmentDate(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  if (STORE.blockedDates.includes(iso)) return false;
  return iso >= earliestDateISO();
}

// Bundle tiers on individual cookie items only (bundleEligible products):
// 5% off 4+, 10% off 6+, 15% off 12+. Best tier applies to cookie subtotal.
export function bundleDiscountRate(cookieCount: number): number {
  if (cookieCount >= 12) return 0.15;
  if (cookieCount >= 6) return 0.1;
  if (cookieCount >= 4) return 0.05;
  return 0;
}
