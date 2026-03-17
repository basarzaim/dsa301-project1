// -----------------------------
// Assignment datasets (exact values provided)
// -----------------------------
const cityPopulationData = [
  { year: 2024, Van: 1118087, Mugla: 1081867, Adana: 2280484, Ankara: 5864049, Istanbul: 15701602, Izmir: 4493242 },
  { year: 2023, Van: 1127612, Mugla: 1066736, Adana: 2270298, Ankara: 5803482, Istanbul: 15655924, Izmir: 4479525 },
  { year: 2022, Van: 1128749, Mugla: 1048185, Adana: 2274106, Ankara: 5782285, Istanbul: 15907951, Izmir: 4462056 },
  { year: 2021, Van: 1141015, Mugla: 1021141, Adana: 2263373, Ankara: 5747325, Istanbul: 15840900, Izmir: 4425789 },
  { year: 2020, Van: 1149342, Mugla: 1000773, Adana: 2258718, Ankara: 5663322, Istanbul: 15462452, Izmir: 4394694 },
  { year: 2019, Van: 1136757, Mugla: 983142, Adana: 2237940, Ankara: 5639076, Istanbul: 15519267, Izmir: 4367251 },
  { year: 2018, Van: 1123784, Mugla: 967487, Adana: 2220125, Ankara: 5503985, Istanbul: 15067724, Izmir: 4320519 },
  { year: 2017, Van: 1106891, Mugla: 938751, Adana: 2216475, Ankara: 5445026, Istanbul: 15029231, Izmir: 4279677 },
  { year: 2016, Van: 1100190, Mugla: 923773, Adana: 2201670, Ankara: 5346518, Istanbul: 14804116, Izmir: 4223545 },
  { year: 2015, Van: 1096397, Mugla: 908877, Adana: 2183167, Ankara: 5270575, Istanbul: 14657434, Izmir: 4168415 },
  { year: 2014, Van: 1085542, Mugla: 894509, Adana: 2165595, Ankara: 5150072, Istanbul: 14377018, Izmir: 4113072 },
  { year: 2013, Van: 1070113, Mugla: 866665, Adana: 2149260, Ankara: 5045083, Istanbul: 14160467, Izmir: 4061074 },
  { year: 2012, Van: 1051975, Mugla: 851145, Adana: 2125635, Ankara: 4965542, Istanbul: 13854740, Izmir: 4005459 },
  { year: 2011, Van: 1022532, Mugla: 838324, Adana: 2108805, Ankara: 4890893, Istanbul: 13624240, Izmir: 3965232 },
  { year: 2010, Van: 1035418, Mugla: 817503, Adana: 2085225, Ankara: 4771716, Istanbul: 13255685, Izmir: 3948848 },
  { year: 2009, Van: 1022310, Mugla: 802381, Adana: 2062226, Ankara: 4650802, Istanbul: 12915158, Izmir: 3868308 },
  { year: 2008, Van: 1004369, Mugla: 791424, Adana: 2026319, Ankara: 4548939, Istanbul: 12697164, Izmir: 3795978 },
  { year: 2007, Van: 979671, Mugla: 766156, Adana: 2006650, Ankara: 4466756, Istanbul: 12573836, Izmir: 3739353 },
  { year: 2000, Van: 877524, Mugla: 715328, Adana: 1849478, Ankara: 4007860, Istanbul: 10018735, Izmir: 3370866 },
  { year: 1990, Van: 637433, Mugla: 562809, Adana: 1934907, Ankara: 3236626, Istanbul: 7309190, Izmir: 2694770 },
  { year: 1985, Van: 547216, Mugla: 486290, Adana: 1725940, Ankara: 3306327, Istanbul: 5842985, Izmir: 2317829 },
  { year: 1980, Van: 468646, Mugla: 438145, Adana: 1485743, Ankara: 2854689, Istanbul: 4741890, Izmir: 1976763 },
  { year: 1975, Van: 386314, Mugla: 400796, Adana: 1240475, Ankara: 2585293, Istanbul: 3904588, Izmir: 1673966 },
  { year: 1970, Van: 325763, Mugla: 368776, Adana: 1035377, Ankara: 2041658, Istanbul: 3019032, Izmir: 1427173 },
  { year: 1965, Van: 266840, Mugla: 334973, Adana: 902712, Ankara: 1644302, Istanbul: 2293823, Izmir: 1234667 },
  { year: 1960, Van: 211034, Mugla: 299611, Adana: 760803, Ankara: 1321380, Istanbul: 1882092, Izmir: 1063490 },
  { year: 1955, Van: 175250, Mugla: 267579, Adana: 628505, Ankara: 1120864, Istanbul: 1533822, Izmir: 910496 },
  { year: 1950, Van: 145944, Mugla: 241640, Adana: 508518, Ankara: 819693, Istanbul: 1166477, Izmir: 768411 },
  { year: 1945, Van: 127858, Mugla: 220678, Adana: 418740, Ankara: 695526, Istanbul: 1078399, Izmir: 673581 },
  { year: 1940, Van: 112975, Mugla: 211445, Adana: 375777, Ankara: 602965, Istanbul: 991237, Izmir: 640107 },
  { year: 1935, Van: 143434, Mugla: 196772, Adana: 383645, Ankara: 534025, Istanbul: 883599, Izmir: 596850 },
  { year: 1927, Van: 75329, Mugla: 175390, Adana: 227718, Ankara: 404720, Istanbul: 794444, Izmir: 526005 }
];

const unemploymentData = [
  { year: 2000, value: 6.5 },
  { year: 2005, value: 10.0 },
  { year: 2010, value: 11.0 },
  { year: 2015, value: 10.0 },
  { year: 2020, value: 13.0 },
  { year: 2022, value: 10.4 },
  { year: 2024, value: 9.0 }
];

const fertilityData = [
  { year: 2000, value: 2.5 },
  { year: 2005, value: 2.2 },
  { year: 2010, value: 2.1 },
  { year: 2015, value: 2.0 },
  { year: 2020, value: 1.76 },
  { year: 2024, value: 1.5 }
];

const gdpPerCapitaData = [
  { year: 2000, value: 4300 },
  { year: 2005, value: 7500 },
  { year: 2010, value: 8500 },
  { year: 2015, value: 10500 },
  { year: 2020, value: 9500 },
  { year: 2024, value: 13000 }
];

// -----------------------------
// Presentation config and labels
// -----------------------------
const cityKeys = ["Van", "Mugla", "Adana", "Ankara", "Istanbul", "Izmir"];
const cityDisplay = {
  Van: "Van",
  Mugla: "Muğla",
  Adana: "Adana",
  Ankara: "Ankara",
  Istanbul: "İstanbul",
  Izmir: "İzmir"
};

const cityColors = {
  Van: "#7c3aed",
  Mugla: "#0ea5e9",
  Adana: "#ef4444",
  Ankara: "#f59e0b",
  Istanbul: "#10b981",
  Izmir: "#3b82f6"
};

const mapCityPositions = {
  Istanbul: { x: 200, y: 60, labelDx: -8, labelDy: -12 },
  Ankara: { x: 378, y: 172, labelDx: 8, labelDy: -12 },
  Izmir: { x: 130, y: 252, labelDx: -10, labelDy: 18 },
  Mugla: { x: 200, y: 340, labelDx: -8, labelDy: 18 },
  Adana: { x: 480, y: 338, labelDx: -8, labelDy: 18 },
  Van: { x: 848, y: 198, labelDx: -8, labelDy: -12 }
};

const sortedCityData = [...cityPopulationData].sort((a, b) => a.year - b.year);
let activeCityKey = null;

const cityChartSvg = document.getElementById("city-chart");
const cityChartWrap = document.getElementById("city-chart-wrap");
const cityLegend = document.getElementById("city-legend");
const tooltip = document.getElementById("tooltip");
const mapLayer = document.getElementById("map-city-layer");

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  return el;
}

function scaleLinear(value, d0, d1, r0, r1) {
  if (d0 === d1) return (r0 + r1) / 2;
  return r0 + ((value - d0) * (r1 - r0)) / (d1 - d0);
}

function formatPopulation(value) {
  return value.toLocaleString("tr-TR");
}

function setActiveCity(cityKey) {
  activeCityKey = cityKey;
  applyHighlightState();
}

function clearActiveCity() {
  activeCityKey = null;
  tooltip.style.opacity = "0";
  applyHighlightState();
}

function applyHighlightState() {
  const lineEls = document.querySelectorAll(".city-line");
  const legendEls = document.querySelectorAll(".legend-item");
  const mapEls = document.querySelectorAll(".map-city");

  [...lineEls, ...legendEls, ...mapEls].forEach((el) => {
    const key = el.dataset.city;
    el.classList.remove("active", "muted");
    if (!activeCityKey) return;
    if (key === activeCityKey) {
      el.classList.add("active");
    } else {
      el.classList.add("muted");
    }
  });
}

// -----------------------------
// Map panel
// -----------------------------
function renderMap() {
  mapLayer.innerHTML = "";
  cityKeys.forEach((cityKey) => {
    const p = mapCityPositions[cityKey];
    const g = createSvgEl("g", { class: "map-city", "data-city": cityKey, tabindex: "0" });

    const circle = createSvgEl("circle", {
      cx: p.x,
      cy: p.y,
      r: 7,
      fill: cityColors[cityKey]
    });

    const label = createSvgEl("text", {
      x: p.x + p.labelDx,
      y: p.y + p.labelDy
    });
    label.textContent = cityDisplay[cityKey];

    g.append(circle, label);
    g.addEventListener("mouseenter", () => setActiveCity(cityKey));
    g.addEventListener("mouseleave", clearActiveCity);
    g.addEventListener("focus", () => setActiveCity(cityKey));
    g.addEventListener("blur", clearActiveCity);
    mapLayer.appendChild(g);
  });
}

// -----------------------------
// City population trends panel
// -----------------------------
function renderCityLegend() {
  cityLegend.innerHTML = "";
  cityKeys.forEach((cityKey) => {
    const item = document.createElement("div");
    item.className = "legend-item";
    item.dataset.city = cityKey;
    item.innerHTML = `<span class="legend-swatch" style="background:${cityColors[cityKey]}"></span>${cityDisplay[cityKey]}`;

    item.addEventListener("mouseenter", () => setActiveCity(cityKey));
    item.addEventListener("mouseleave", clearActiveCity);
    cityLegend.appendChild(item);
  });
}

function renderCityChart() {
  const width = Math.max(680, Math.floor(cityChartWrap.clientWidth));
  const height = 390;
  const m = { top: 18, right: 18, bottom: 45, left: 72 };
  const innerW = width - m.left - m.right;
  const innerH = height - m.top - m.bottom;
  const years = sortedCityData.map((d) => d.year);
  const xMin = Math.min(...years);
  const xMax = Math.max(...years);

  const allCityValues = sortedCityData.flatMap((d) => cityKeys.map((k) => d[k]));
  const yMin = 0;
  const rawYMax = Math.max(...allCityValues);
  const yMax = Math.ceil(rawYMax / 1000000) * 1000000;

  cityChartSvg.innerHTML = "";
  cityChartSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const g = createSvgEl("g", { transform: `translate(${m.left},${m.top})` });
  cityChartSvg.appendChild(g);

  // Horizontal grid lines
  const yTicks = 6;
  for (let i = 0; i <= yTicks; i += 1) {
    const val = yMin + ((yMax - yMin) * i) / yTicks;
    const y = scaleLinear(val, yMin, yMax, innerH, 0);
    const gl = createSvgEl("line", {
      x1: 0,
      y1: y,
      x2: innerW,
      y2: y,
      class: "gridline"
    });
    g.appendChild(gl);
  }

  // Axes
  const axis = createSvgEl("g", { class: "axis" });
  const xAxisLine = createSvgEl("line", {
    x1: 0,
    y1: innerH,
    x2: innerW,
    y2: innerH,
    stroke: "#b8c7dd"
  });
  const yAxisLine = createSvgEl("line", {
    x1: 0,
    y1: 0,
    x2: 0,
    y2: innerH,
    stroke: "#b8c7dd"
  });
  axis.append(xAxisLine, yAxisLine);

  const xTickCount = 7;
  for (let i = 0; i < xTickCount; i += 1) {
    const year = Math.round(xMin + ((xMax - xMin) * i) / (xTickCount - 1));
    const x = scaleLinear(year, xMin, xMax, 0, innerW);
    const tick = createSvgEl("line", {
      x1: x,
      y1: innerH,
      x2: x,
      y2: innerH + 6,
      stroke: "#9badca"
    });
    const text = createSvgEl("text", {
      x,
      y: innerH + 20,
      "text-anchor": "middle"
    });
    text.textContent = String(year);
    axis.append(tick, text);
  }

  for (let i = 0; i <= yTicks; i += 1) {
    const val = yMin + ((yMax - yMin) * i) / yTicks;
    const y = scaleLinear(val, yMin, yMax, innerH, 0);
    const tick = createSvgEl("line", {
      x1: -6,
      y1: y,
      x2: 0,
      y2: y,
      stroke: "#9badca"
    });
    const text = createSvgEl("text", {
      x: -10,
      y: y + 4,
      "text-anchor": "end"
    });
    text.textContent = val >= 1000000 ? `${(val / 1000000).toFixed(0)}M` : String(val);
    axis.append(tick, text);
  }

  g.appendChild(axis);

  // Axis labels
  const xLabel = createSvgEl("text", {
    x: m.left + innerW / 2,
    y: height - 8,
    "text-anchor": "middle",
    fill: "#334155",
    "font-size": "12"
  });
  xLabel.textContent = "Year";

  const yLabel = createSvgEl("text", {
    x: 16,
    y: m.top + innerH / 2,
    "text-anchor": "middle",
    fill: "#334155",
    "font-size": "12",
    transform: `rotate(-90 16 ${m.top + innerH / 2})`
  });
  yLabel.textContent = "Population";

  cityChartSvg.append(xLabel, yLabel);

  // City lines + hover points
  cityKeys.forEach((cityKey) => {
    const d = sortedCityData
      .map((row) => {
        const x = scaleLinear(row.year, xMin, xMax, 0, innerW);
        const y = scaleLinear(row[cityKey], yMin, yMax, innerH, 0);
        return `${x},${y}`;
      })
      .join(" ");

    const pl = createSvgEl("polyline", {
      points: d,
      class: "city-line",
      "data-city": cityKey,
      stroke: cityColors[cityKey]
    });
    pl.addEventListener("mouseenter", () => setActiveCity(cityKey));
    pl.addEventListener("mouseleave", clearActiveCity);
    g.appendChild(pl);

    sortedCityData.forEach((row) => {
      const cx = scaleLinear(row.year, xMin, xMax, 0, innerW);
      const cy = scaleLinear(row[cityKey], yMin, yMax, innerH, 0);
      const hoverDot = createSvgEl("circle", {
        cx,
        cy,
        r: 5,
        fill: "transparent",
        "data-city": cityKey
      });
      hoverDot.style.cursor = "pointer";
      hoverDot.addEventListener("mouseenter", (event) => {
        setActiveCity(cityKey);
        const rect = cityChartWrap.getBoundingClientRect();
        tooltip.style.left = `${event.clientX - rect.left}px`;
        tooltip.style.top = `${event.clientY - rect.top}px`;
        tooltip.innerHTML = `<strong>${cityDisplay[cityKey]}</strong><br>${row.year}: ${formatPopulation(row[cityKey])}`;
        tooltip.style.opacity = "1";
      });
      hoverDot.addEventListener("mouseleave", () => {
        tooltip.style.opacity = "0";
        clearActiveCity();
      });
      g.appendChild(hoverDot);
    });
  });

  applyHighlightState();
}

// -----------------------------
// National indicator mini charts
// -----------------------------
function renderMiniLineChart(svgId, data, lineColor, formatter) {
  const svg = document.getElementById(svgId);
  const width = Math.max(270, Math.floor(svg.clientWidth));
  const height = 170;
  const m = { top: 10, right: 10, bottom: 28, left: 44 };
  const innerW = width - m.left - m.right;
  const innerH = height - m.top - m.bottom;

  const years = data.map((d) => d.year);
  const values = data.map((d) => d.value);
  const xMin = Math.min(...years);
  const xMax = Math.max(...years);
  const minV = Math.min(...values);
  const maxV = Math.max(...values);
  const pad = (maxV - minV || 1) * 0.15;
  const yMin = minV - pad;
  const yMax = maxV + pad;

  svg.innerHTML = "";
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const g = createSvgEl("g", { transform: `translate(${m.left},${m.top})` });
  svg.appendChild(g);

  // Grid
  for (let i = 0; i <= 3; i += 1) {
    const y = (innerH * i) / 3;
    g.appendChild(createSvgEl("line", { x1: 0, y1: y, x2: innerW, y2: y, class: "gridline" }));
  }

  // Axis lines
  g.appendChild(createSvgEl("line", { x1: 0, y1: innerH, x2: innerW, y2: innerH, stroke: "#b8c7dd" }));
  g.appendChild(createSvgEl("line", { x1: 0, y1: 0, x2: 0, y2: innerH, stroke: "#b8c7dd" }));

  // X ticks
  [xMin, xMax].forEach((year) => {
    const x = scaleLinear(year, xMin, xMax, 0, innerW);
    const t = createSvgEl("text", { x, y: innerH + 17, "text-anchor": "middle", class: "axis" });
    t.textContent = String(year);
    g.appendChild(t);
  });

  // Y ticks
  [yMin, (yMin + yMax) / 2, yMax].forEach((v) => {
    const y = scaleLinear(v, yMin, yMax, innerH, 0);
    const t = createSvgEl("text", { x: -8, y: y + 4, "text-anchor": "end", class: "axis" });
    t.textContent = formatter(v);
    g.appendChild(t);
  });

  // Line
  const points = data
    .map((d) => {
      const x = scaleLinear(d.year, xMin, xMax, 0, innerW);
      const y = scaleLinear(d.value, yMin, yMax, innerH, 0);
      return `${x},${y}`;
    })
    .join(" ");

  g.appendChild(createSvgEl("polyline", { points, fill: "none", stroke: lineColor, "stroke-width": 2.5 }));
}

function renderIndicators() {
  renderMiniLineChart("unemployment-chart", unemploymentData, "#f97316", (v) => `${v.toFixed(1)}`);
  renderMiniLineChart("fertility-chart", fertilityData, "#8b5cf6", (v) => `${v.toFixed(2)}`);
  renderMiniLineChart("gdp-chart", gdpPerCapitaData, "#0f766e", (v) => `${Math.round(v / 1000)}k`);
}

function debounce(fn, ms) {
  let t = null;
  return () => {
    clearTimeout(t);
    t = setTimeout(fn, ms);
  };
}

function initDashboard() {
  renderMap();
  renderCityLegend();
  renderCityChart();
  renderIndicators();
}

initDashboard();
window.addEventListener(
  "resize",
  debounce(() => {
    renderCityChart();
    renderIndicators();
  }, 140)
);
