import { Item, Mode } from "./types.js";

export function spin(items: Item[], mode: Mode): Item {
  const active = items.filter(i => !i.eliminated);

  const weights = active.map(i => {
    const p = i.points <= 0 ? 0.0001 : i.points;
    return mode === "win" ? p : 1 / p;
  });

  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;

  for (let i = 0; i < active.length; i++) {
    r -= weights[i];
    if (r <= 0) return active[i];
  }

  return active[active.length - 1];
}