export const HOURLY_ESCALATION_RATE = 0.003;
export const ONE_DAY_HOURS = 24;
export const ONE_DAY_COMMISSION_RATE = 0.08;
export const INSTANT_COMMISSION_RATE = 0.12;

export function clampElapsedHours(hours) {
  return Math.min(ONE_DAY_HOURS, Math.max(0, Number(hours) || 0));
}

export function priceAfterHours(basePrice, elapsedHours) {
  const hours = clampElapsedHours(elapsedHours);
  return basePrice * ((1 + HOURLY_ESCALATION_RATE) ** hours);
}

export function commissionRate(payoutMode) {
  if (payoutMode === "instant") return INSTANT_COMMISSION_RATE;
  if (payoutMode === "one-day") return ONE_DAY_COMMISSION_RATE;
  throw new RangeError(`unknown payout mode: ${payoutMode}`);
}

export function commissionAmount(price, payoutMode) {
  return price * commissionRate(payoutMode);
}

export function sellerNetProceeds(price, payoutMode) {
  return price - commissionAmount(price, payoutMode);
}
