/** What happened to a cell in one step: it came from this many cells away, it is new, or nothing. */
export type Move = number | "new" | undefined;

/** Compares an array with how it looked one step earlier. */
export function movesOf(cells: string[], before: string[] | undefined): Move[] {
  if (!before || cells.every((cell, i) => cell === before[i])) return cells.map(() => undefined);
  const removed = before.length - cells.length;
  if (removed > 0 && cells.every((cell, i) => cell === before[i + removed])) return cells.map(() => removed);

  const sorted = (all: string[]) => JSON.stringify([...all].sort());
  const reordered = sorted(cells) === sorted(before);
  const free = new Set(cells.flatMap((cell, i) => (cell === before[i] ? [] : [i])));
  return cells.map((cell, i) => {
    if (cell === before[i]) return undefined;
    if (!reordered) return "new";
    const from = [...free].find((j) => before[j] === cell)!;
    free.delete(from);
    return from - i;
  });
}
