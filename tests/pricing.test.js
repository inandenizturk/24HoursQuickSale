import assert from "node:assert/strict";
import test from "node:test";

import {
  HOURLY_ESCALATION_RATE,
  INSTANT_COMMISSION_RATE,
  ONE_DAY_COMMISSION_RATE,
  commissionAmount,
  priceAfterHours,
  sellerNetProceeds,
} from "../js/pricing.js";

test("compounds price escalation and clamps at the 24-hour window", () => {
  const base = 100;
  assert.equal(priceAfterHours(base, 0), 100);
  assert.equal(priceAfterHours(base, 1), 100 * (1 + HOURLY_ESCALATION_RATE));
  assert.equal(priceAfterHours(base, 12), 100 * ((1 + HOURLY_ESCALATION_RATE) ** 12));
  assert.equal(priceAfterHours(base, 24), 100 * ((1 + HOURLY_ESCALATION_RATE) ** 24));
  assert.equal(priceAfterHours(base, 48), priceAfterHours(base, 24));
});

test("uses the two documented commission rates", () => {
  assert.equal(commissionAmount(100, "one-day"), 100 * ONE_DAY_COMMISSION_RATE);
  assert.equal(commissionAmount(100, "instant"), 100 * INSTANT_COMMISSION_RATE);
});

test("calculates seller net proceeds", () => {
  assert.equal(sellerNetProceeds(250, "one-day"), 230);
  assert.equal(sellerNetProceeds(250, "instant"), 220);
});
