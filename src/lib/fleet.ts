// One move to a horizontal or vertical neighbor costs one. The walls are fixed,
// so the single-robot problem does not depend on the other robots' positions.
const board = [
  "................",
  ".A.....##....1..",
  "....#.......#...",
  "....#..##.......",
  "..B.#.....2.....",
  "......#...##....",
  ".C....#.......4.",
  "....#...##......",
  "...D....#..3....",
  "................",
];
export const columns = board[0].length;
export const rows = board.length;
const cells = board.join("");
export const robots = ["A", "B", "C", "D"];
export const targets = ["1", "2", "3", "4"].map((key) => cells.indexOf(key));
export const walls = [...cells].flatMap((key, i) => (key === "#" ? [i] : []));
const neighbors = [...cells].map((_, i) =>
  [i + 1, i - 1, i + columns, i - columns].filter(
    (j) =>
      j >= 0 &&
      j < cells.length &&
      cells[j] !== "#" &&
      (Math.abs(i - j) === columns ||
        Math.floor(i / columns) === Math.floor(j / columns)),
  ),
);

function routesFrom(origin: number) {
  // Forward dynamic programming. Layer k is the set of cells first reachable
  // in k moves. Once a cell has a finite value, later layers cannot improve it.
  const cost = Array<number>(cells.length).fill(Infinity);
  cost[origin] = 0;
  let layer = [origin];
  while (layer.length) {
    const next: number[] = [];
    for (const i of layer) {
      for (const j of neighbors[i]) {
        if (cost[j] <= cost[i] + 1) continue;
        cost[j] = cost[i] + 1;
        next.push(j);
      }
    }
    layer = next;
  }

  // Trace the Bellman minimizers backwards. Break ties by continuing straight.
  const paths = targets.map((target) => {
    if (!Number.isFinite(cost[target]))
      throw new Error("Unreachable fleet target");
    const path = [target];
    let cell = target;
    let direction = -1;
    while (cell !== origin) {
      const previous = neighbors[cell].filter(
        (j) => cost[j] === cost[cell] - 1,
      );
      const parent =
        previous.find((j) => j - cell === direction) ?? previous[0];
      direction = parent - cell;
      cell = parent;
      path.push(cell);
    }
    return path.reverse();
  });
  return { origin, cost, paths, moves: targets.map((i) => cost[i]) };
}

export const fleet = robots.map((key) => routesFrom(cells.indexOf(key)));
export const nearest = fleet.map((robot) =>
  robot.moves.indexOf(Math.min(...robot.moves)),
);
export const independent = fleet.map((robot, i) => robot.paths[nearest[i]]);

// Equal masses and one target per robot reduce optimal transport to assignment.
// Four robots give just 24 permutations. Compare them using the route costs.
function assign(remaining: number[]): { total: number; goals: number[] } {
  if (!remaining.length) return { total: 0, goals: [] };
  const robot = fleet[fleet.length - remaining.length];
  return remaining
    .map((goal) => {
      const rest = assign(remaining.filter((i) => i !== goal));
      return {
        total: robot.moves[goal] + rest.total,
        goals: [goal, ...rest.goals],
      };
    })
    .reduce((a, b) => (a.total <= b.total ? a : b));
}
export const assignment = assign(targets.map((_, i) => i));
export const routes = fleet.map((robot, i) => robot.paths[assignment.goals[i]]);
const maxMoves = Math.max(...routes.map((path) => path.length - 1));

// The plot, cost matrix, stage controls and accessible description all use
// the same timeline. Holding a row briefly makes the costs readable at speed.
const first = 0.08,
  interval = 0.13;
export const rowTimes = robots.map((_, i) => first + (i + 0.88) * interval);
export const stages = [
  { title: "Fleet", start: 0, seek: 0 },
  { title: "Routes", start: first, seek: rowTimes[0] },
  { title: "Assignment", start: first + fleet.length * interval, seek: 0.73 },
];
export function fleetState(t: number) {
  const stage = t < first ? 0 : t < stages[2].start ? 1 : 2;
  const u = (t - first) / interval;
  const active = stage === 1 ? Math.min(fleet.length - 1, Math.floor(u)) : -1;
  const front =
    active < 0 ? 0 : ((u - active) * Math.max(...fleet[active].moves)) / 0.72;
  const conflict = stage === 2 && t < 0.69;
  const departure = 0.79;
  const travel = maxMoves * Math.max(0, (t - departure) / (1 - departure));
  return { stage, active, front, conflict, travel };
}
