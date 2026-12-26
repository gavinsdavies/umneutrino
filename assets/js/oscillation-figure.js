// Draws the nu_mu -> nu_e appearance probability at DUNE and redraws it as the
// reader changes delta_CP. The physics comes from nuosclab-physics.js, an
// unmodified copy of web/physics.js in github.com/gavinsdavies/nuosclab.
import { nufastProbabilities, DEFAULT_PMNS, PRESETS } from "./nuosclab-physics.js";

const { L_km, rho_gcc, E_peak } = PRESETS.DUNE;
const E_MIN = 1, E_MAX = 8, P_MAX = 0.1, POINTS = 220;
const BOX = { left: 54, right: 548, top: 12, bottom: 250 };
const energies = Array.from({ length: POINTS }, (_, i) => E_MIN + ((E_MAX - E_MIN) * i) / (POINTS - 1));

const x = (e) => BOX.left + ((e - E_MIN) / (E_MAX - E_MIN)) * (BOX.right - BOX.left);
const y = (p) => BOX.bottom - (p / P_MAX) * (BOX.bottom - BOX.top);
const percent = (p) => `${(p * 100).toFixed(1)}%`;

function appearance(es, degrees, anti) {
  const pmns = { ...DEFAULT_PMNS, delta_cp: (degrees * Math.PI) / 180 };
  return nufastProbabilities(es, L_km, rho_gcc, pmns, anti).map((row) => row[1]);
}

function node(name, attrs, text) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text) el.textContent = text;
  return el;
}

function setUp(figure) {
  const svg = figure.querySelector("svg");
  const slider = figure.querySelector("input");
  const output = figure.querySelector("output");
  const readout = figure.querySelector("[data-osc-readout]");

  for (const p of [0, 0.05, 0.1]) {
    svg.append(
      node("line", { x1: BOX.left, x2: BOX.right, y1: y(p), y2: y(p), stroke: "var(--grid)" }),
      node("text", { x: BOX.left - 8, y: y(p) + 4, "text-anchor": "end" }, `${p * 100}%`),
    );
  }
  for (const e of [1, 2, 4, 6, 8]) {
    svg.append(node("text", { x: x(e), y: BOX.bottom + 22, "text-anchor": e === 8 ? "end" : "middle" }, String(e)));
  }
  svg.append(node("text", { x: (BOX.left + BOX.right) / 2, y: BOX.bottom + 46, "text-anchor": "middle" }, "Neutrino energy (GeV)"));

  const cursor = node("line", { y1: BOX.top, y2: BOX.bottom, stroke: "var(--text)" });
  const series = [false, true].map((anti) => {
    const color = anti ? "var(--nubar)" : "var(--nu)";
    return {
      anti,
      line: node("path", { fill: "none", stroke: color, "stroke-width": 2, "stroke-linejoin": "round" }),
      dot: node("circle", { r: 5, fill: color, stroke: "var(--surface)", "stroke-width": 2 }),
    };
  });
  svg.append(cursor, ...series.map((s) => s.line), ...series.map((s) => s.dot));

  let energy = E_peak;

  function drawCursor() {
    cursor.setAttribute("x1", x(energy));
    cursor.setAttribute("x2", x(energy));
    const values = series.map((s) => {
      const p = appearance([energy], Number(slider.value), s.anti)[0];
      s.dot.setAttribute("cx", x(energy));
      s.dot.setAttribute("cy", y(p));
      return percent(p);
    });
    readout.textContent = `At ${energy.toFixed(1)} GeV: ${values[0]} for neutrinos, ${values[1]} for antineutrinos.`;
  }

  function draw() {
    const degrees = Number(slider.value);
    output.textContent = `${String(degrees).replace("-", "−")}°`;
    for (const s of series) {
      const ps = appearance(energies, degrees, s.anti);
      s.line.setAttribute("d", ps.map((p, i) => `${i ? "L" : "M"}${x(energies[i]).toFixed(1)} ${y(p).toFixed(1)}`).join(""));
    }
    drawCursor();
  }

  svg.addEventListener("pointermove", (event) => {
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const e = E_MIN + ((point.x - BOX.left) / (BOX.right - BOX.left)) * (E_MAX - E_MIN);
    energy = Math.min(E_MAX, Math.max(E_MIN, e));
    drawCursor();
  });
  svg.addEventListener("pointerleave", () => {
    energy = E_peak;
    drawCursor();
  });
  slider.addEventListener("input", draw);
  draw();
}

document.querySelectorAll("[data-osc]").forEach(setUp);
