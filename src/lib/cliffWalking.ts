// A reproducible tabular OT-TRPO example for Cliff Walking. The TD step,
// discount and trust region follow Table 1 of arXiv:2210.11137. We cap
// episodes at 40 moves for the replay and use empirical visit frequencies.
export const start = 36;
export const goal = 47;
export const limit = 40;
export const isCliff = (state: number) => state > start && state < goal;
const actions = [0, 1, 2, 3]; // Up, right, down, left
const alpha = 0.999999;
const discount = 0.2;
const radius = 0.01;

function step(s: number, a: number) {
  const x = s % 12,
    y = Math.floor(s / 12);
  return [y > 0 ? s - 12 : s, x < 11 ? s + 1 : s, y < 3 ? s + 12 : s, x > 0 ? s - 1 : s][a];
}

function update(policy: number[][], q: number[][], visits: number[]) {
  // For binary action costs every unit of probability moved costs the same.
  // At each square the best destination is the action with the largest Q.
  // Allocate the shared budget in order of gain per unit of transport cost.
  const moves = [];
  for (const [s, count] of visits.entries()) {
    if (!count) continue;
    const best = q[s].indexOf(Math.max(...q[s]));
    for (const from of actions) {
      const gain = q[s][best] - q[s][from];
      if (gain > 0 && policy[s][from] > 0) moves.push({ s, from, best, gain });
    }
  }
  let budget = radius * visits.reduce((a, b) => a + b, 0);
  for (const { s, from, best } of moves.sort((a, b) => b.gain - a.gain)) {
    if (budget <= 0) break;
    const p = Math.min(policy[s][from], budget / visits[s]);
    policy[s][from] -= p;
    policy[s][best] += p;
    budget -= p * visits[s];
  }
}

export function cliffWalks() {
  const policy = Array.from({ length: start + 1 }, () => [0.25, 0.25, 0.25, 0.25]);
  const q = policy.map(() => [0, 0, 0, 0]);
  let seed = 3;
  function sample(s: number) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    let u = (seed + 0.5) / 4294967296;
    for (const a of actions) if ((u -= policy[s][a]) < 0) return a;
    return 3;
  }

  const replays = [];
  for (let attempt = 1; attempt <= 200; attempt++) {
    const path = [{ state: start, reward: 0, falls: 0 }];
    const visits = policy.map(() => 0);
    let s = start,
      a = sample(s);
    for (let i = 0; i < limit && s !== goal; i++) {
      visits[s]++;
      const state = step(s, a);
      const fall = isCliff(state);
      const reward = fall ? -100 : -1;
      path.push({ state, reward: path[i].reward + reward, falls: path[i].falls + Number(fall) });
      const next = fall ? start : state;
      const b = next === goal ? 0 : sample(next);
      // On-policy temporal difference (SARSA), bootstrapping at the time limit.
      const future = next === goal ? 0 : discount * q[next][b];
      q[s][a] += alpha * (reward + future - q[s][a]);
      s = next;
      a = b;
    }
    // Keep the first try, the first successful crossing and the final policy.
    if (attempt === 1 || (s === goal && replays.length === 1) || attempt === 200) {
      replays.push({ attempt, path, up: Math.round(100 * policy[start][0]) });
    }
    update(policy, q, visits);
  }
  return replays;
}
