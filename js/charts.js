/* charts.js — Chart.js interactive sample dashboard (illustrative data only) */

const SAMPLE_DATA = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  revenue: [420, 485, 460, 530, 610, 590, 675, 720, 690, 780, 840, 905], // thousands
  orders: [310, 342, 328, 401, 452, 438, 496, 530, 512, 575, 620, 668],
  categories: [
    { label: "Electronics", value: 2840 },
    { label: "Fashion", value: 2130 },
    { label: "Home & Kitchen", value: 1720 },
    { label: "Beauty", value: 1280 },
    { label: "Sports", value: 960 },
  ],
  distribution: [
    { label: "Product Sales", value: 58 },
    { label: "Services", value: 22 },
    { label: "Subscriptions", value: 12 },
    { label: "Other", value: 8 },
  ],
};

let salesTrendChart = null;

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function chartTextColor() {
  return cssVar("--text-soft") || "#9fb0cd";
}

function chartGridColor() {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "rgba(15, 40, 90, 0.08)"
    : "rgba(148, 178, 255, 0.1)";
}

function baseChartOptions() {
  const textColor = chartTextColor();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: textColor, usePointStyle: true, boxWidth: 8 } },
      tooltip: {
        backgroundColor: "rgba(10, 15, 30, 0.92)",
        borderColor: "rgba(148, 178, 255, 0.25)",
        borderWidth: 1,
        titleColor: "#eaf0fb",
        bodyColor: "#c6d2ea",
        padding: 12,
        cornerRadius: 10,
      },
    },
    scales: {
      x: { ticks: { color: textColor }, grid: { color: chartGridColor() } },
      y: { ticks: { color: textColor }, grid: { color: chartGridColor() } },
    },
  };
}

function lastNMonths(n) {
  // Always ends at the current month so the selector feels live.
  const now = new Date();
  const labels = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    labels.push(SAMPLE_DATA.months[d.getMonth()]);
  }
  return labels;
}

function buildSalesTrend(ctx, months) {
  const options = baseChartOptions();
  options.interaction = { mode: "index", intersect: false };
  const accent = cssVar("--accent") || "#22d3ee";
  const accent2 = cssVar("--accent-2") || "#3b82f6";

  const data = SAMPLE_DATA.revenue.slice(-months.length);
  salesTrendChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: months,
      datasets: [
        {
          label: "Revenue (₹K) — sample",
          data,
          borderColor: accent,
          backgroundColor: `${accent}22`,
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: accent2,
        },
      ],
    },
    options,
  });
}

function buildCategoryChart() {
  const ctx = document.getElementById("categoryChart");
  if (!ctx) return;
  const options = baseChartOptions();
  delete options.scales; // doughnut has no axes
  const colors = ["#3b82f6", "#22d3ee", "#f59e0b", "#10b981", "#8b5cf6"];

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: SAMPLE_DATA.categories.map((c) => c.label),
      datasets: [
        {
          label: "Sales (₹K) — sample",
          data: SAMPLE_DATA.categories.map((c) => c.value),
          backgroundColor: colors.map((c) => `${c}cc`),
          borderColor: colors,
          borderWidth: 1,
          borderRadius: 8,
        },
      ],
    },
    options: {
      ...options,
      indexAxis: "y",
      scales: {
        x: { ticks: { color: chartTextColor() }, grid: { color: chartGridColor() } },
        y: { ticks: { color: chartTextColor() }, grid: { display: false } },
      },
    },
  });
}

function buildRevenueChart() {
  const ctx = document.getElementById("revenueChart");
  if (!ctx) return;
  const options = baseChartOptions();
  delete options.scales;
  const colors = ["#3b82f6", "#22d3ee", "#f59e0b", "#10b981"];

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: SAMPLE_DATA.distribution.map((d) => `${d.label} — sample`),
      datasets: [
        {
          data: SAMPLE_DATA.distribution.map((d) => d.value),
          backgroundColor: colors.map((c) => `${c}d9`),
          borderColor: chartGridColor(),
          borderWidth: 2,
          hoverOffset: 10,
        },
      ],
    },
    options: { ...options, cutout: "62%" },
  });
}

function animateValue(el, target, formatter) {
  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = formatter(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function updateKPIs(months) {
  const rev = SAMPLE_DATA.revenue.slice(-months);
  const orders = SAMPLE_DATA.orders.slice(-months);
  const totalRev = rev.reduce((a, b) => a + b, 0);
  const totalOrders = orders.reduce((a, b) => a + b, 0);
  const avg = Math.round((totalRev * 1000) / totalOrders);

  animateValue(document.getElementById("kpiRevenue"), totalRev, (v) => `₹${v.toLocaleString("en-IN")}K`);
  animateValue(document.getElementById("kpiOrders"), totalOrders, (v) => v.toLocaleString("en-IN"));
  animateValue(document.getElementById("kpiAvg"), avg, (v) => `₹${v.toLocaleString("en-IN")}`);
}

function initCharts() {
  const trend = document.getElementById("salesTrendChart");
  if (!trend || typeof Chart === "undefined") return;

  const buttons = document.querySelectorAll(".range-btn");

  function setRange(months) {
    buttons.forEach((b) => b.classList.toggle("active", Number(b.dataset.range) === months));
    document.getElementById("rangeLabel").textContent =
      `Showing sample data: last ${months} month${months > 1 ? "s" : ""}`;
    const labels = lastNMonths(months);
    if (salesTrendChart) salesTrendChart.destroy();
    buildSalesTrend(trend.getContext("2d"), labels);
    updateKPIs(months);
  }

  buttons.forEach((b) =>
    b.addEventListener("click", () => setRange(Number(b.dataset.range)))
  );

  document.addEventListener("themechange", () => {
    // Rebuild charts so colors match the new theme.
    const active = Number(document.querySelector(".range-btn.active").dataset.range);
    const months = active;
    salesTrendChart.destroy();
    buildSalesTrend(trend.getContext("2d"), lastNMonths(months));
    updateKPIs(months);
  });

  setRange(6);
}
