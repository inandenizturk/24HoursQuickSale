# QuickSale

Play online: https://inandenizturk.github.io/24HoursQuickSale/

QuickSale is a marketplace for items that need to be sold urgently. It is
designed for one-day sales: a seller can list a product when they need money
quickly, while buyers see the price and remaining time window in the browser.

## Business rules

- If the seller wants the sale proceeds deposited within one day, an 8%
  commission is deducted.
- If the seller wants the money deposited immediately, a 12% commission of the
  sale price is deducted.
- The listing price increases by 0.3% every hour during the 24-hour window.

The price escalation is **compounded**: after `h` elapsed hours,
`price = base price × (1 + 0.003)^h`, with `h` clamped to the 0–24 hour window.
This rule is implemented in the pure functions in `js/pricing.js`.

## Run locally

There is no build step and no npm dependency:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. The unified page reuses the visual language
of the original countdown and animated price-graph iterations. It provides:

- a live countdown to the 24-hour deadline;
- the current compounded listing price;
- an instant/within-one-day payout toggle with commission and seller net;
- a 24-hour price graph; and
- a simulated wallet/listing interaction for the static demo.

The original standalone iterations remain in the repository for reference:
`QuickSale-hover.html`, `CompletedOneHour+hover.html`,
`ConstantCursorHTMLcode.html`, `MouseCursorHover.html`,
`OneDayGraphShownQuickSale.html`, `Quicksalebackground.html`,
`CountdownTimer.html`, and `TryOneDayGraphShownQuickSale.html`.

## Tests

Run the pricing tests with Node's built-in test runner:

```bash
node --test tests/
```

Original project post:
https://x.com/inan_turk_deniz/status/1853314811217465661
