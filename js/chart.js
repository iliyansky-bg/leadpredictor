/**
 * LeadPredictor – horizontal stacked-overlay bar chart (plain SVG, no libraries).
 */
const FunnelChart = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const el = (name, attrs = {}) => {
    const node = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  };

  /** Pick a "nice" axis step so we get roughly 5–7 ticks. */
  function niceStep(max) {
    const raw = max / 6;
    const pow = Math.pow(10, Math.floor(Math.log10(raw || 1)));
    const n = raw / pow;
    const nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
    return nice * pow;
  }

  function render(container, data, labels) {
    container.innerHTML = "";
    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 300);
    const m = { top: 8, right: 10, bottom: 28, left: 30 };
    const w = width - m.left - m.right;
    const h = height - m.top - m.bottom;

    const max = Math.max(1, ...data.map((d) => d.prospects));
    const step = niceStep(max);
    const xMax = Math.max(step, Math.ceil(max / step) * step);
    const x = (v) => (v / xMax) * w;
    const rowH = h / Math.max(data.length, 1);
    const barH = rowH * 0.88;

    const svg = el("svg", { viewBox: `0 0 ${width} ${height}` });
    const g = el("g", { transform: `translate(${m.left},${m.top})` });
    svg.appendChild(g);

    // Grid
    const grid = el("g", { class: "grid" });
    for (let v = 0; v <= xMax + 1e-9; v += step) {
      grid.appendChild(el("line", { x1: x(v), x2: x(v), y1: 0, y2: h }));
    }
    data.forEach((_, i) => {
      const y = i * rowH + rowH / 2;
      grid.appendChild(el("line", { x1: 0, x2: w, y1: y, y2: y }));
    });
    g.appendChild(grid);

    // Bars
    const tooltip = document.createElement("div");
    tooltip.className = "tooltip";

    data.forEach((d, i) => {
      const y = i * rowH + (rowH - barH) / 2;
      const row = el("g", { class: "row" });
      [
        ["prospects", d.prospects],
        ["leads", d.leads],
        ["customers", d.customers],
      ].forEach(([key, value]) => {
        // Layers are drawn widest first, so the smaller ones sit on top.
        row.appendChild(el("rect", {
          class: `bar bar-${key}`,
          x: 0,
          y,
          width: Math.max(x(value), value > 0 ? 2 : 0),
          height: barH,
        }));
      });

      row.addEventListener("mousemove", (ev) => {
        const box = container.getBoundingClientRect();
        tooltip.innerHTML =
          `${labels.month} #${d.month}<br>` +
          `${labels.prospects}: ${d.prospects}<br>` +
          `${labels.leads}: ${d.leads}<br>` +
          `${labels.customers}: ${d.customers}`;
        let left = ev.clientX - box.left + 14;
        if (left + 140 > box.width) left = box.width - 140;
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${ev.clientY - box.top}px`;
        tooltip.classList.add("visible");
      });
      row.addEventListener("mouseleave", () => tooltip.classList.remove("visible"));
      g.appendChild(row);
    });

    // Y axis
    const yAxis = el("g", { class: "axis" });
    yAxis.appendChild(el("line", { x1: 0, x2: 0, y1: 0, y2: h }));
    data.forEach((d, i) => {
      const cy = i * rowH + rowH / 2;
      yAxis.appendChild(el("line", { x1: -5, x2: 0, y1: cy, y2: cy }));
      const t = el("text", { x: -9, y: cy + 3, "text-anchor": "end" });
      t.textContent = d.month;
      yAxis.appendChild(t);
    });
    const yTitle = el("text", {
      transform: `translate(${-22},${h / 2}) rotate(-90)`,
      "text-anchor": "middle",
    });
    yTitle.textContent = labels.months;
    yAxis.appendChild(yTitle);
    g.appendChild(yAxis);

    // X axis
    const xAxis = el("g", { class: "axis", transform: `translate(0,${h})` });
    xAxis.appendChild(el("line", { x1: 0, x2: w, y1: 0, y2: 0 }));
    for (let v = 0; v <= xMax + 1e-9; v += step) {
      xAxis.appendChild(el("line", { x1: x(v), x2: x(v), y1: 0, y2: 5 }));
      const t = el("text", { x: x(v), y: 16, "text-anchor": "middle" });
      t.textContent = `${+v.toFixed(2)} ${labels.people}`;
      xAxis.appendChild(t);
    }
    g.appendChild(xAxis);

    container.appendChild(svg);
    container.appendChild(tooltip);
  }

  return { render };
})();
