import {
  assignment,
  columns,
  fleet,
  fleetState,
  independent,
  nearest,
  robots,
  routes,
  rows,
  targets,
  walls,
} from "./fleet";

type Point = [number, number];
const cyan = "#81dbff",
  amber = "#ffc275",
  night = "#091828";
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const xy = (cell: number): Point => [
  cell % columns,
  Math.floor(cell / columns),
];

export function transport(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  const panel = ctx.canvas.closest<HTMLElement>("[data-scene]")!;
  const entries = panel.querySelectorAll("tbody tr");
  const tabs = panel.querySelectorAll(".steps button");
  const result = panel.querySelector("[data-result]")!;
  const state = { stage: -1, active: -1, layer: -1, conflict: false };

  function updateTable({
    stage,
    active,
    front,
    conflict,
  }: ReturnType<typeof fleetState>) {
    const layer = Math.floor(front);
    if (
      state.stage === stage &&
      state.active === active &&
      state.layer === layer &&
      state.conflict === conflict
    )
      return;
    Object.assign(state, { stage, active, layer, conflict });
    tabs.forEach((tab, i) => {
      if (i === stage) tab.setAttribute("aria-current", "step");
      else tab.removeAttribute("aria-current");
    });
    entries.forEach((row, i) => {
      row.classList.toggle("active", active === i);
      row
        .querySelector("button")!
        .setAttribute("aria-pressed", String(active === i));
      row.querySelectorAll("td").forEach((td, j) => {
        const ready =
          stage === 2 ||
          i < active ||
          (i === active && fleet[i].moves[j] <= front);
        td.classList.toggle("pending", !ready);
        td.classList.toggle(
          "selected",
          stage === 2 && !conflict && assignment.goals[i] === j,
        );
        td.classList.toggle("nearest", conflict && nearest[i] === j);
      });
    });
    result.textContent =
      stage === 0
        ? "One drone per flag"
        : stage === 1
          ? "Dynamic programming · " + robots[active]
          : conflict
            ? "A, B and C prefer flag 2"
            : "Minimum total · " + assignment.total + " moves";
  }

  // Orthographic view of the grid. Distances are measured on the board,
  // before projection. All geometry is in units of one square.
  const scale = Math.min(width / 19.8, height / 10.1);
  const unit = Math.max(1, 25 / scale);
  const project = (x: number, y: number, z = 0): Point => {
    const u = x - (columns - 1) / 2,
      v = y - (rows - 1) / 2;
    return [u - 0.21 * v, 0.055 * u + 0.765 * v - z + 0.23];
  };
  const positions = Array.from({ length: rows * columns }, (_, i) =>
    project(...xy(i)),
  );
  function polygon(points: Point[], fill: string, edge?: string) {
    ctx.beginPath();
    for (const pt of points) ctx.lineTo(...pt);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (edge) {
      ctx.lineWidth = 0.02;
      ctx.strokeStyle = edge;
      ctx.stroke();
    }
  }
  function block(
    x: number,
    y: number,
    w: number,
    d: number,
    z: number,
    depth: number,
    wall: boolean,
  ) {
    const a = project(x, y, z),
      b = project(x + w, y, z);
    const c = project(x + w, y + d, z),
      e = project(x, y + d, z);
    const bb = project(x + w, y, z - depth),
      cc = project(x + w, y + d, z - depth);
    const ee = project(x, y + d, z - depth);
    polygon([b, bb, cc, c], wall ? "#263e56" : "#101f32");
    polygon([e, ee, cc, c], wall ? "#42617b" : "#203f5b");
    polygon(
      [a, b, c, e],
      wall ? "#587794" : "#10283c",
      wall ? "#83a1b9" : "#41627c",
    );
  }
  function ring(
    x: number,
    y: number,
    r: number,
    fill: string,
    edge?: string,
    roundness = 0.77,
  ) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * roundness, 0, 0, 2 * Math.PI);
    ctx.fillStyle = fill;
    ctx.fill();
    if (edge) {
      ctx.lineWidth = 0.04;
      ctx.strokeStyle = edge;
      ctx.stroke();
    }
  }
  function text(
    value: string,
    x: number,
    y: number,
    size: number,
    color: string,
  ) {
    ctx.fillStyle = color;
    ctx.font = "650 " + size * scale + "px Inter, system-ui, sans-serif";
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1 / scale, 1 / scale);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(value, 0, 0);
    ctx.restore();
  }

  // Cache the projected tiles. As the dynamic program advances, light up a
  // tile when a route of that length first reaches it.
  const tiles = positions.map(([x, y]) => {
    const path = new Path2D();
    path.moveTo(x - 0.38, y - 0.39);
    path.lineTo(x + 0.58, y - 0.34);
    path.lineTo(x + 0.38, y + 0.39);
    path.lineTo(x - 0.58, y + 0.34);
    path.closePath();
    return path;
  });
  const blocked = new Set(walls);
  const occupied = new Set([
    ...targets.flatMap((i) => [i, i - columns]),
    ...fleet.flatMap((r) => [r.origin, r.origin - columns - 1]),
  ]);
  function board(active: number, front: number) {
    block(-0.52, -0.52, columns + 0.04, rows + 0.04, 0, 0.17, false);
    tiles.forEach((tile, index) => {
      if (blocked.has(index)) return;
      const d = active < 0 ? Infinity : fleet[active].cost[index];
      const behind = front - d;
      ctx.fillStyle = behind < 0 ? "#122b41" : "#163955";
      ctx.fill(tile);
      ctx.strokeStyle = "#2c4b65";
      ctx.lineWidth = 0.017 * unit;
      ctx.stroke(tile);
      if (behind >= 0) {
        ctx.fillStyle =
          "rgba(74, 193, 252, " +
          (0.42 * clamp(1 - behind / 3) + 0.16 * clamp(1 - d / 16)) +
          ")";
        ctx.fill(tile);
        if (behind < 3 && !occupied.has(index) && scale >= 23) {
          ctx.globalAlpha = clamp((3 - behind) / 2);
          const [x, y] = positions[index];
          text(
            String(d),
            x,
            y - (blocked.has(index + columns) ? 0.17 : 0),
            0.34 * unit,
            "#daeeff",
          );
          ctx.globalAlpha = 1;
        }
      }
    });
    for (const index of walls) {
      const [x, y] = xy(index);
      block(x - 0.46, y - 0.46, 0.92, 0.92, 0.36, 0.36, true);
    }
  }

  function at(path: number[], time: number): Point {
    const step = Math.min(Math.floor(time), path.length - 1);
    const [x, y] = positions[path[step]];
    if (step === path.length - 1) return [x, y];
    const [u, v] = positions[path[step + 1]];
    return [x + (u - x) * (time - step), y + (v - y) * (time - step)];
  }
  function drawRoutes(paths: number[][], color: string, front = Infinity) {
    ctx.beginPath();
    for (const path of paths) {
      ctx.moveTo(...positions[path[0]]);
      for (let k = 1; k < path.length && k <= front; k++)
        ctx.lineTo(...positions[path[k]]);
      ctx.lineTo(...at(path, front));
    }
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 0.18 * scale;
    ctx.lineWidth = 0.075 * unit;
    ctx.stroke();
    ctx.shadowBlur = 0;
    for (const path of paths) {
      for (let k = 1; k < path.length - 1 && k <= front; k++) {
        ring(...positions[path[k]], 0.059 * unit, color);
      }
      if (front < path.length - 1)
        ring(...at(path, front), 0.11 * unit, "#ffffff");
    }
  }

  function flag(cell: number, j: number, lit: boolean) {
    const [x, y] = positions[cell];
    const size = Math.max(1, 23 / scale);
    ctx.save();
    ctx.translate(x, y);
    ring(0, 0, 0.4, lit ? "#ffc27555" : "#ffc2751f", amber);
    ring(0, 0, 0.115, amber);
    ctx.scale(size, size);
    ctx.fillStyle = "#ffe6b4";
    // Keep flag 3 below the route to flag 4 on narrow screens.
    const pole = j === 2 && size > 1 ? 1.25 / size : 1.25;
    const lean = 1.25 - pole;
    polygon(
      [
        [-0.023, 0],
        [lean - 0.023, -pole],
        [lean + 0.023, -pole],
        [0.023, 0],
      ],
      "#ffe6b4",
    );
    ctx.translate(lean, 1.03 - pole);
    polygon(
      [
        [0, -1.06],
        [0.77, -1.06],
        [0.67, -0.77],
        [0.77, -0.48],
        [0, -0.48],
      ],
      lit ? "#ffcc7b" : "#e5aa5e",
    );
    text(String(j + 1), 0.33, -0.75, 0.43, night);
    ctx.restore();
  }

  function drone(x: number, y: number, i: number, t: number, focus: boolean) {
    const size = Math.max(1, 22 / scale);
    ctx.save();
    ctx.translate(x, y);
    ring(0.03, 0.05, 0.42, "#020a149e");
    if (focus) {
      ring(0, 0, 0.73 + 0.05 * Math.sin(48 * t), "#80dfff24", cyan);
      ring(0, 0, 0.52, "#80dfff44", cyan);
    }
    ctx.scale(size, size);
    ctx.translate(0, -0.28 + 0.03 * Math.sin(t * 36 + i));
    ctx.rotate(0.06);
    ctx.strokeStyle = "#d1eaff";
    ctx.lineWidth = 0.08;
    ctx.beginPath();
    for (const a of [-1, 1]) {
      ctx.moveTo(-0.31, -0.23 * a);
      ctx.lineTo(0.31, 0.23 * a);
    }
    ctx.stroke();
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        ctx.save();
        ctx.translate(0.31 * a, 0.23 * b);
        ring(0, 0, 0.215, "#16304b", cyan);
        ctx.scale(1, 0.77);
        ctx.rotate(a * b * (t * 455 + i));
        ctx.fillStyle = "#9ee2ff";
        ctx.fillRect(-0.17, -0.034, 0.34, 0.068);
        ctx.restore();
      }
    ring(0, 0.05, 0.22, "#2680c7");
    ring(0, -0.02, 0.21, "#dff6ff", "#65cfff");
    ctx.restore();

    const labelSize = Math.max(1, 26 / scale);
    const tx = x - 0.84 * labelSize,
      ty = y - 0.85 * labelSize;
    ring(tx, ty, 0.31 * labelSize, focus ? cyan : "#091a2b", cyan, 1);
    text(
      robots[i],
      tx,
      ty + 0.018 * labelSize,
      0.415 * labelSize,
      focus ? night : "#b9edff",
    );
  }

  return (t: number) => {
    const data = fleetState(t);
    const { stage, active, front, conflict, travel } = data;
    updateTable(data);
    ctx.fillStyle = night;
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    board(active, front);
    if (active >= 0) {
      drawRoutes(fleet[active].paths, cyan, Math.max(0, front - 2.5));
    } else if (stage === 2) {
      drawRoutes(conflict ? independent : routes, conflict ? cyan : amber);
    }
    targets.forEach((cell, j) => {
      if (conflict && j === 1)
        ring(
          ...positions[cell],
          0.65 + Math.sin(t * 90) * 0.09,
          "#ffd28c44",
          amber,
        );
      flag(
        cell,
        j,
        stage === 2 || (active >= 0 && fleet[active].moves[j] <= front),
      );
    });
    routes.forEach((path, i) => {
      ctx.globalAlpha = active < 0 || active === i ? 1 : 0.35;
      drone(...at(path, travel), i, t, active === i);
    });
    ctx.restore();
    if (stage === 0) return "Four drones, four flags";
    if (conflict) return "The closest flag for drones A, B and C is flag 2.";
    if (stage === 1)
      return (
        "Routes from drone " +
        robots[active] +
        ", " +
        Math.min(Math.floor(front), Math.max(...fleet[active].moves)) +
        " moves explored"
      );
    return (
      "Minimum total " +
      assignment.total +
      " moves. " +
      routes
        .map(
          (path, i) =>
            robots[i] +
            " to flag " +
            (assignment.goals[i] + 1) +
            ", " +
            Math.min(Math.floor(travel), path.length - 1) +
            " of " +
            (path.length - 1),
        )
        .join(". ")
    );
  };
}
