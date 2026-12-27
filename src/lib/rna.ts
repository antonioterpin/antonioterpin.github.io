import snapshots from "../data/rna.json";

// Terpin et al., Learning Diffusion at Lightspeed, Fig. 5 (arXiv:2406.12616).
// Each row contains a seeded sample of 900 markers from rna-trajectory/gt_all
// and every third node of the corresponding 100×100 rna-potential plot.
// Coordinates and relative contour levels are scaled to [0, 1000]. The
// minimum-squared-distance ordering between 2D samples is for animation only.
// The paper fits five components and does not observe individual trajectories.
const cyan = "#81dbff";
const gold = "#ffc275";
const muted = "#afc3d6";
const paper = "#091828";

// Pause at the measured snapshots and ease between them. The date buttons
// and the chart both use this clock, including when seeking in reverse.
export function snapshotTime(time: number) {
  const t = time * (snapshots.length - 1);
  const i = Math.floor(t);
  const phase = Math.max(0, Math.min(1, (t - i - 0.2) / 0.6));
  return i + phase * phase * (3 - 2 * phase);
}

export function rna(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const stacked = width < height;
  const w = stacked ? width : width / 2;
  const h = stacked ? height / 2 : height;
  const font = Math.max(12, Math.min(16, w / 25));
  const pad = Math.max(12, w * 0.045);
  const x = pad + font * 1.8;
  const y = font * 3.2;
  const pw = w - x - pad;
  const ph = h - y - font * 2.4;
  const size = Math.sqrt(snapshots[0].levels.length);
  const field = new Float32Array(size * size);
  const shade = document.createElement("canvas");
  shade.width = shade.height = size;
  const c = shade.getContext("2d")!;
  const pixels = c.createImageData(size, size);

  function text(s: string, px: number, py: number, color: string, align: CanvasTextAlign, title = false) {
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.font = (title ? "600 " + (font + 1) : "500 " + font) + "px Inter, system-ui, sans-serif";
    ctx.fillText(s, px, py);
  }

  function axes(title: string, color: string, note: string) {
    text(title, x, font * 2.1, color, "left", true);
    text(note, w - pad, font * 2.1, muted, "right");
    text("PC 1", x + pw / 2, h - font * 0.59, muted, "center");
    ctx.save();
    ctx.translate(pad + font * 0.55, y + ph / 2);
    ctx.rotate(-Math.PI / 2);
    text("PC 2", 0, 0, muted, "center");
    ctx.restore();
    ctx.strokeStyle = "#36516a";
    ctx.strokeRect(x, y, pw, ph);
  }

  function potential(a: number[], b: number[], u: number) {
    for (let k = 0; k < field.length; k++) {
      const value = (a[k] + (b[k] - a[k]) * u) / 1000;
      field[k] = value;
      pixels.data[4 * k] = 9 + 12 * value;
      pixels.data[4 * k + 1] = 24 + 82 * value;
      pixels.data[4 * k + 2] = 40 + 92 * value;
      pixels.data[4 * k + 3] = 255;
    }
    c.putImageData(pixels, 0, 0);
    ctx.drawImage(shade, 0.5, 0.5, size - 1, size - 1, x, y, pw, ph);
    // Intersect each grid square with the level sets of the interpolated field.
    const dx = pw / (size - 1),
      dy = ph / (size - 1);
    ctx.beginPath();
    for (let row = 0; row < size - 1; row++) {
      for (let col = 0; col < size - 1; col++) {
        const k = row * size + col;
        const tl = field[k],
          tr = field[k + 1],
          bl = field[k + size],
          br = field[k + size + 1];
        const left = x + col * dx,
          top = y + row * dy;
        const lo = Math.min(tl, tr, bl, br),
          hi = Math.max(tl, tr, bl, br);
        for (let level = (Math.floor(lo * 10) + 1) / 10; level <= hi && level < 1; level += 0.1) {
          let start = true;
          function cross(px: number, py: number) {
            if (start) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
            start = !start;
          }
          if (tl < level !== tr < level) cross(left + (dx * (level - tl)) / (tr - tl), top);
          if (tr < level !== br < level) cross(left + dx, top + (dy * (level - tr)) / (br - tr));
          if (bl < level !== br < level) cross(left + (dx * (level - bl)) / (br - bl), top + dy);
          if (tl < level !== bl < level) cross(left, top + (dy * (level - tl)) / (bl - tl));
        }
      }
    }
    ctx.lineWidth = Math.max(1.05, w / 385);
    ctx.lineCap = "round";
    ctx.strokeStyle = "#ffd295d9";
    ctx.stroke();
  }

  let previous = -1;
  let description = "";
  return (time: number) => {
    const t = snapshotTime(time);
    if (t === previous) return description;
    previous = t;
    const i = Math.min(Math.floor(t), snapshots.length - 2);
    const a = snapshots[i],
      b = snapshots[i + 1];
    const u = t - i;
    const days = u === 0 ? a.days : u === 1 ? b.days : a.days + " → " + b.days;
    const when = "Days " + days;
    ctx.save();
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, Math.ceil(width), Math.ceil(height));
    axes("RNA profiles", cyan, when);
    ctx.fillStyle = "#0e2437";
    ctx.fillRect(x, y, pw, ph);
    ctx.strokeStyle = "#19364d";
    ctx.beginPath();
    for (let j = 1; j < 5; j++) {
      ctx.moveTo(x + (pw * j) / 5, y);
      ctx.lineTo(x + (pw * j) / 5, y + ph);
      ctx.moveTo(x, y + (ph * j) / 5);
      ctx.lineTo(x + pw, y + (ph * j) / 5);
    }
    ctx.stroke();
    ctx.fillStyle = cyan;
    ctx.globalAlpha = 0.77;
    const radius = Math.max(1.1, Math.min(w, h) / 210);
    for (let j = 0; j < a.cells.length; j += 2) {
      const px = a.cells[j] + u * (b.cells[j] - a.cells[j]);
      const py = a.cells[j + 1] + u * (b.cells[j + 1] - a.cells[j + 1]);
      ctx.beginPath();
      ctx.arc(x + (pw * px) / 1000, y + (ph * py) / 1000, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.translate(stacked ? 0 : w, stacked ? h : 0);
    axes("Learned potential", gold, "JKOnet*");
    potential(a.levels, b.levels, u);
    ctx.restore();
    description = u > 0 && u < 1 ? "Transition from days " + a.days + " to days " + b.days : "Snapshot, " + when;
    return description;
  };
}
