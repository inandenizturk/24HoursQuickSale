import {
  commissionAmount,
  commissionRate,
  ONE_DAY_HOURS,
  priceAfterHours,
  sellerNetProceeds,
} from "./pricing.js";

const BASE_PRICE = 3.8;
const WINDOW_MS = ONE_DAY_HOURS * 60 * 60 * 1000;
const startTime = Date.now();
const deadline = startTime + WINDOW_MS;
const canvas = document.querySelector("#priceChart");
const context = canvas.getContext("2d");
const elements = {
  countdown: document.querySelector("#countdown"),
  livePrice: document.querySelector("#livePrice"),
  hoursElapsed: document.querySelector("#hoursElapsed"),
  instantPayout: document.querySelector("#instantPayout"),
  payoutMode: document.querySelector("#payoutMode"),
  commission: document.querySelector("#commission"),
  commissionAmount: document.querySelector("#commissionAmount"),
  netProceeds: document.querySelector("#netProceeds"),
  connectWallet: document.querySelector("#connectWallet"),
  listItem: document.querySelector("#listItem"),
  status: document.querySelector("#status"),
};

function elapsedHours() {
  return Math.min(ONE_DAY_HOURS, Math.max(0, (Date.now() - startTime) / 3600000));
}

function formatSol(value) {
  return `${value.toFixed(3)} SOL`;
}

function drawGraph(hours) {
  const width = canvas.width;
  const height = canvas.height;
  const padding = { top: 20, right: 20, bottom: 40, left: 62 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const points = Array.from({ length: 25 }, (_, hour) => ({ hour, price: priceAfterHours(BASE_PRICE, hour) }));
  const min = BASE_PRICE;
  const max = points.at(-1).price;
  const x = (hour) => padding.left + (hour / ONE_DAY_HOURS) * chartWidth;
  const y = (price) => padding.top + ((max - price) / (max - min)) * chartHeight;
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#fff";
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "#e5e7eb";
  context.lineWidth = 1;
  for (const hour of [0, 6, 12, 18, 24]) {
    context.beginPath();
    context.moveTo(x(hour), padding.top);
    context.lineTo(x(hour), height - padding.bottom);
    context.stroke();
  }
  context.beginPath();
  points.forEach((point, index) => index ? context.lineTo(x(point.hour), y(point.price)) : context.moveTo(x(point.hour), y(point.price)));
  context.lineTo(x(24), height - padding.bottom);
  context.lineTo(x(0), height - padding.bottom);
  context.closePath();
  context.fillStyle = "rgb(59 130 246 / 10%)";
  context.fill();
  context.beginPath();
  points.forEach((point, index) => index ? context.lineTo(x(point.hour), y(point.price)) : context.moveTo(x(point.hour), y(point.price)));
  context.strokeStyle = "#3b82f6";
  context.lineWidth = 3;
  context.stroke();
  context.fillStyle = "#4b5563";
  context.font = "14px Arial";
  context.textAlign = "center";
  [0, 6, 12, 18, 24].forEach((hour) => context.fillText(`${hour}h`, x(hour), height - 14));
  context.textAlign = "right";
  context.fillText(formatSol(min), padding.left - 8, height - padding.bottom + 4);
  context.fillText(formatSol(max), padding.left - 8, padding.top + 5);
  context.beginPath();
  context.moveTo(x(hours), padding.top);
  context.lineTo(x(hours), height - padding.bottom);
  context.strokeStyle = "#10b981";
  context.setLineDash([5, 5]);
  context.stroke();
  context.setLineDash([]);
}

function updatePayout(price) {
  const mode = elements.instantPayout.checked ? "instant" : "one-day";
  elements.payoutMode.textContent = mode === "instant" ? "Instant payout" : "Within one day";
  elements.commission.textContent = `${(commissionRate(mode) * 100).toFixed(2)}%`;
  elements.commissionAmount.textContent = formatSol(commissionAmount(price, mode));
  elements.netProceeds.textContent = formatSol(sellerNetProceeds(price, mode));
}

function update() {
  const hours = elapsedHours();
  const price = priceAfterHours(BASE_PRICE, hours);
  const remaining = Math.max(0, deadline - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  const hour = Math.floor(totalSeconds / 3600);
  const minute = Math.floor((totalSeconds % 3600) / 60);
  const second = totalSeconds % 60;
  elements.countdown.textContent = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
  elements.livePrice.textContent = formatSol(price);
  elements.hoursElapsed.textContent = `${hours.toFixed(1)} hours elapsed`;
  updatePayout(price);
  drawGraph(hours);
}

elements.instantPayout.addEventListener("change", update);
elements.connectWallet.addEventListener("click", () => {
  elements.connectWallet.textContent = "Wallet Connected (Demo)";
  elements.status.textContent = "Simulated wallet mode is active; no payment is sent.";
});
elements.listItem.addEventListener("click", () => {
  elements.status.textContent = "Listing published for the 24-hour QuickSale window.";
});
update();
setInterval(update, 1000);
