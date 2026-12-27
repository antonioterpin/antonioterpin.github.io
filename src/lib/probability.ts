import { transport } from "./fleetScene";
import { cliffWalks, start, goal, limit, isCliff } from "./cliffWalking";
import { rna } from "./rna";
import streets from "../data/manhattan.json";

type Context = CanvasRenderingContext2D;
type Frame = (time: number) => string | void;
type Painter = (ctx: Context, width: number, height: number) => Frame;
type Point = [number, number];
const { PI, hypot } = Math;
const tau = 2 * PI;
const ink = "#162e4b",
  blue = "#1c5598",
  red = "#9c3047";
const gold = "#ffc275",
  night = "#091828";

function dot(ctx: Context, x: number, y: number, radius: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, tau);
  ctx.fill();
}

function label(
  ctx: Context,
  text: string,
  x: number,
  y: number,
  size: number,
  color = ink,
  align: CanvasTextAlign = "center",
) {
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.font = "500 " + size + "px Inter, system-ui, sans-serif";
  ctx.fillText(text, x, y);
}

function line(ctx: Context, points: Point[], stroke: string, thickness = 1) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = thickness;
  ctx.stroke();
}

// Keep fixed geometry off the animation loop, especially the street network.
function background(ctx: Context, draw: (layer: Context) => void) {
  const layer = document.createElement("canvas");
  layer.width = ctx.canvas.width;
  layer.height = ctx.canvas.height;
  const c = layer.getContext("2d")!;
  c.setTransform(ctx.getTransform());
  draw(c);
  return layer;
}

// Geometry from Fig. 1 of the supplied separation-principle-marl.pdf, p. 2.
// Street segments and 50 polylines rotated 55° for landscape display.
// The PDF records paths, not timestamps. Parameterize each by arc length.
const manhattan: Painter = (ctx, w, h) => {
  const scale = Math.min(w / streets.width, h / streets.height);
  const road = new Path2D(streets.roads);
  const routes = streets.routes.map((points) => {
    const distances = [0];
    points.slice(1).forEach(([x, y], i) => {
      distances.push(distances[i] + hypot(x - points[i][0], y - points[i][1]));
    });
    const length = distances[distances.length - 1];
    const path = new Path2D("M" + points.join("L"));
    return { points, distances, length, path };
  });
  const offsetX = (w - scale * streets.width) / 2,
    offsetY = (h - scale * streets.height) / 2;
  const map = background(ctx, (c) => {
    c.fillStyle = night;
    c.fillRect(0, 0, w, h);
    c.translate(offsetX, offsetY);
    c.scale(scale, scale);
    c.strokeStyle = "#375671";
    c.lineWidth = 1.65;
    c.stroke(road);
    for (const { path } of routes) {
      c.strokeStyle = "#51beec66";
      c.lineWidth = 4;
      c.stroke(path);
    }
  });
  return (t) => {
    ctx.drawImage(map, 0, 0, w, h);
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);
    ctx.lineJoin = "round";
    ctx.lineWidth = 3.6;
    for (const { points, distances, length, path } of routes) {
      const d = t * length;
      let i = 1;
      while (i < points.length - 1 && distances[i] <= d) i++;
      const f = (d - distances[i - 1]) / (distances[i] - distances[i - 1] || 1);
      const [x0, y0] = points[i - 1];
      const x = x0 + f * (points[i][0] - x0),
        y = y0 + f * (points[i][1] - y0);
      const [u, v] = points[points.length - 1];
      ctx.setLineDash([d, length + 1]);
      ctx.strokeStyle = "#99e6ffbd";
      ctx.stroke(path);
      ctx.setLineDash([]);
      ctx.fillStyle = gold;
      ctx.fillRect(u - 6, v - 6, 12, 12);
      dot(ctx, x, y, 16, "#4bbcff55");
      dot(ctx, x, y, 6, "white");
    }
    ctx.restore();
  };
};

// Figure 1 of Lanzetti, Terpin and Dörfler, arXiv:2406.10676. Minimize
// x+y (or its expectation) on a Euclidean (or W₂) ball of radius one.
const optimality: Painter = (ctx, w, h) => {
  const stacked = h > w;
  const width = stacked ? w : w / 2;
  const height = stacked ? h / 2 : h;
  const size = Math.max(12, Math.min(17, width / 26));
  const pad = 0.05 * width;
  const radius = Math.max(4, width * .011);
  const k = Math.SQRT1_2;

  // Orthonormal coordinates along the level sets of x+y and their normal.
  // The seven offsets i/2, i=-3,...,3 have mean zero and mean square one.
  // Expanding the cloud along the level sets and translating it downhill
  // is a gradient of a convex quadratic, hence this pairing is optimal.
  const offsets = [-1.3, .15, -1.5, .46, -.36, 2.25, 1.15];

  function arrow(from: Point, to: Point) {
    const dx = to[0] - from[0], dy = to[1] - from[1];
    const length = hypot(dx, dy);
    if (length > 2.8 * radius) {
      ctx.save();
      ctx.translate(...to);
      ctx.rotate(Math.atan2(dy, dx));
      const tip = -1.55 * radius;
      line(ctx, [[-length, 0], [tip, 0]], ink, Math.max(1.6, radius * 0.36));
      const wing = Math.min(1.4 * radius, (length + tip - radius) / 2);
      line(ctx, [[tip - wing, -wing * .65], [tip, 0], [tip - wing, wing * .65]], ink, Math.max(1.6, radius * .36));
      ctx.restore();
    }
    dot(ctx, ...from, radius + 1, "white");
    dot(ctx, ...from, radius, red);
    ctx.fillStyle = blue;
    ctx.fillRect(to[0] - radius, to[1] - radius, 2 * radius, 2 * radius);
  }

  return (time) => {
    // The point and distribution both stay on their unit spheres. The common
    // normal component approaches −1 as the tangential component vanishes.
    const u = Math.min(1, time / .84);
    const angle = 1.1 * (1 - u * u * (3 - 2 * u));
    const normal = Math.cos(angle), tangent = Math.sin(angle);
    const change = -Math.SQRT2 * normal;
    const value = "−" + (-change).toFixed(2);
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, Math.ceil(w), Math.ceil(h));

    for (const cloud of [false, true]) {
      ctx.save();
      if (cloud) ctx.translate(stacked ? 0 : width, stacked ? height : 0);
      const unit = height * (cloud ? .157 : .33);
      const cx = width / 2 + (cloud ? .22 * unit : 0);
      const cy = height * .54 - (cloud ? .31 * unit : 0);
      const at = (along: number, up: number): Point =>
        [cx + unit * k * (along + up), cy + unit * k * (along - up)];
      const left = .055 * width, right = width - left;
      const top = .15 * height, bottom = .94 * height;
      label(ctx, cloud ? "Wasserstein space" : "Euclidean space", pad, .094 * height, size, ink, "left");
      label(ctx, (cloud ? "Mean change  " : "Change  ") + value, width - pad, .094 * height, size, blue, "right");
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, top, right - left, bottom - top);
      ctx.clip();

      if (!cloud) dot(ctx, cx, cy, unit, "#edf4fc");
      for (let j = -5; j <= 5; j++) {
        const level = j * (cloud ? .66 : .33);
        line(ctx, [at(-6, level), at(6, level)], "#dce5ef");
      }
      line(ctx, [[left,cy],[right,cy]], "#9aadc1");
      line(ctx, [[cx,top],[cx,bottom]], "#9aadc1");
      if (cloud) {
        offsets.forEach((rise, i) => {
          const s = i - 3;
          arrow(at(.82 * s, rise), at((.82 + tangent / 2) * s, rise - normal));
        });
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, unit, 0, tau);
        ctx.strokeStyle = "#7894b4";
        ctx.lineWidth = 1.7;
        ctx.stroke();
        line(ctx, [at(-3, -normal), at(3, -normal)], "#397f75", 2);
        arrow([cx, cy], at(-tangent, -normal));
      }
      ctx.restore();
      label(ctx, "x", right, cy - size * .5, size * .92, ink, "right");
      label(ctx, "y", cx + size * .5, top + .85 * size, size * .92, ink, "left");
      ctx.restore();
    }
    line(ctx, stacked ? [[pad,height],[w-pad,height]] : [[width,pad],[width,h-pad]], "#e1e6ec");
    return "Change in x plus y and its mean: " + change.toFixed(2) +
      (u === 1 ? ". All arrows now point one unit diagonally down and left." : ". Both distances are one.");
  };
};

const policy: Painter = (ctx, w, h) => {
  const replays = cliffWalks();
  const stacked = h > w;
  const width = stacked ? w : w / 3;
  const height = stacked ? h / 3 : h;
  const size = Math.max(12, Math.min(16, width / 22));
  const pad = 0.055 * width;
  const cell = (width - 2 * pad) / 12;
  const top = (height * 0.76 - 4 * cell) / 2;
  const x = (s: number) => pad + ((s % 12) + 0.5) * cell;
  const y = (s: number) => top + (Math.floor(s / 12) + 0.5) * cell;
  const green = "#137258";

  function board() {
    ctx.fillStyle = "#f4f7fb";
    ctx.fillRect(pad, top, cell * 12, cell * 4);
    ctx.fillStyle = "#dbeafa";
    ctx.fillRect(pad, top + 3 * cell, cell, cell);
    ctx.fillStyle = "#d9f2e7";
    ctx.fillRect(pad + 11 * cell, top + 3 * cell, cell, cell);
    const grid = "#ccd7e4";
    for (let i = 0; i <= 12; i++)
      line(
        ctx,
        [
          [pad + i * cell, top],
          [pad + i * cell, top + 4 * cell],
        ],
        grid,
      );
    for (let i = 0; i <= 4; i++)
      line(
        ctx,
        [
          [pad, top + i * cell],
          [width - pad, top + i * cell],
        ],
        grid,
      );
    ctx.fillStyle = "#fae5e5";
    ctx.fillRect(pad + cell, top + 3 * cell, 10 * cell, cell);
    for (let j = 0; j < 18; j++) {
      const left = pad + (1 + j * 0.5) * cell;
      line(
        ctx,
        [
          [left, top + 4 * cell],
          [left + cell, top + 3 * cell],
        ],
        "#f2cdce",
      );
    }
    label(ctx, "Cliff", width / 2, y(start) + size * 0.33, size, red);

    const fx = x(goal) - 0.14 * cell,
      fy = y(goal) - 0.35 * cell;
    line(
      ctx,
      [
        [fx, fy + 0.7 * cell],
        [fx, fy],
      ],
      green,
      1.8,
    );
    ctx.fillStyle = green;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + 0.52 * cell, fy + 0.19 * cell);
    ctx.lineTo(fx, fy + 0.36 * cell);
    ctx.fill();
  }

  return (t) => {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, Math.ceil(w), Math.ceil(h));
    const time = Math.min(1, t / 0.92) * limit;
    const descriptions = replays.map(({ attempt, path, up }, index) => {
      const i = Math.min(Math.floor(time), path.length - 1);
      const { state, reward, falls } = path[i];
      const done = state === goal;
      const score = String(reward).replace("-", "−");
      const status = done ? "Goal reached" : i === limit ? "Time limit" : isCliff(state) ? "Fell" : "";
      ctx.save();
      ctx.translate(stacked ? 0 : width * index, stacked ? height * index : 0);
      if (index) {
        line(
          ctx,
          stacked
            ? [
                [pad, 0],
                [width - pad, 0],
              ]
            : [
                [0, 12],
                [0, height - 12],
              ],
          "#e1e7ef",
        );
      }
      board();
      label(ctx, "Attempt " + attempt, pad, top * 0.58 + size * 0.3, size, ink, "left");
      label(ctx, "Reward " + score, width - pad, top * 0.58 + size * 0.3, size, ink, "right");
      const bottom = top + cell * 4 + top * 0.46 + size * 0.32;
      const counts = i + (i === 1 ? " move" : " moves") + " · " + falls + (falls === 1 ? " fall" : " falls");
      label(ctx, counts, pad, bottom, size, ink, "left");
      label(ctx, status, width - pad, bottom, size, done ? green : red, "right");

      // Show the learned probability independently of the sampled first move.
      const level = height * 0.91;
      label(ctx, "Chance of moving up first", pad, level - 0.7 * size, size, ink, "left");
      label(ctx, up + "%", width - pad, level - 0.7 * size, size, blue, "right");
      ctx.fillStyle = "#e3ebf5";
      ctx.fillRect(pad, level, width - 2 * pad, size * 0.36);
      ctx.fillStyle = blue;
      ctx.fillRect(pad, level, ((width - 2 * pad) * up) / 100, size * 0.36);

      // A fall costs a move and resets the agent without drawing a path through the cliff.
      const last = Math.min(i + 1, path.length - 1);
      const destination = path[last].state;
      const f = last === i ? 1 : Math.min(1, (time - i) * 1.45);
      let px = x(start),
        py = y(start);
      ctx.lineCap = "round";
      for (let j = 1; j <= last; j++) {
        const prev = path[j - 1].state;
        const from = isCliff(prev) ? start : prev;
        const to = path[j].state;
        const phase = j === last ? f : 1;
        px = x(from) + phase * (x(to) - x(from));
        py = y(from) + phase * (y(to) - y(from));
        line(
          ctx,
          [
            [x(from), y(from)],
            [px, py],
          ],
          isCliff(to) ? red : "#4383cc",
          Math.max(2, cell * 0.125),
        );
        if (isCliff(to) && j <= i) {
          const d = cell * 0.18;
          for (const sign of [-1, 1])
            line(
              ctx,
              [
                [px - d, py - d * sign],
                [px + d, py + d * sign],
              ],
              red,
              2.3,
            );
        }
      }
      dot(ctx, x(start), y(start), cell * 0.15, blue);
      if (!done) {
        const r = Math.max(4, cell * 0.24);
        dot(ctx, px, py, r + 1.6, "white");
        dot(ctx, px, py, r, isCliff(destination) && f === 1 ? red : blue);
      }
      ctx.restore();
      return ["Attempt " + attempt, counts, "reward " + score, status, up + "% chance of moving up first"]
        .filter(Boolean)
        .join(", ");
    });
    return descriptions.join(". ");
  };
};

export const scenes = {
  transport,
  manhattan,
  optimality,
  policy,
  diffusion: rna,
};
export type Scene = keyof typeof scenes;
