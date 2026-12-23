export const TEACHERS = ["Aina", "Farid", "Mei", "Ravi", "Siti", "Hana", "Nora", "Izz"];
export const CLASSES = ["K1", "K2", "K3", "K4"];

export type Slot = string | null;
/** Two slots on one side of recess. The same name twice is one merged block. */
export type Half = [Slot, Slot];
export type Row = [beforeRecess: Half, afterRecess: Half];

type Random = () => number;

const ATTEMPTS = 60;

/** Repeatable random numbers, for a plan that must not change between renders. */
export function seededRandom(seed: number): Random {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

function shuffle<T>(items: Iterable<T>, random: Random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Each teacher takes one class. Blocks merge only when teachers are short. */
function planHalf(teachers: string[], random: Random): Half[] {
  const pool = shuffle(teachers, random);
  const shortage = 2 * CLASSES.length - teachers.length;
  const merged = new Set(shuffle(CLASSES, random).slice(0, Math.max(0, shortage)));
  return CLASSES.map((name) => {
    const first = pool.shift() ?? null;
    return [first, merged.has(name) ? first : (pool.shift() ?? null)];
  });
}

const countRepeats = (before: Half[], after: Half[]) =>
  after.reduce(
    (total, half, row) => total + half.filter((name) => name && before[row].includes(name)).length,
    0,
  );

export function planDay(teachers: string[], random: Random = Math.random): Row[] {
  const before = planHalf(teachers, random);

  // Prefer a plan where teachers get a different class after recess.
  let after = planHalf(teachers, random);
  let repeats = countRepeats(before, after);
  for (let attempt = 1; attempt < ATTEMPTS && repeats > 0; attempt++) {
    const candidate = planHalf(teachers, random);
    const candidateRepeats = countRepeats(before, candidate);
    if (candidateRepeats < repeats) {
      after = candidate;
      repeats = candidateRepeats;
    }
  }
  return CLASSES.map((_, row) => [before[row], after[row]]);
}

export const isMerged = ([first, second]: Half) => first !== null && first === second;

export function removeTeacher(plan: Row[], teacher: string): Row[] {
  const clear = (slot: Slot) => (slot === teacher ? null : slot);
  return plan.map(([before, after]) => [
    [clear(before[0]), clear(before[1])],
    [clear(after[0]), clear(after[1])],
  ]);
}

export function countPlan(plan: Row[]) {
  const halves = plan.flat();
  return {
    empty: halves.flat().filter((slot) => slot === null).length,
    merged: halves.filter(isMerged).length,
  };
}
