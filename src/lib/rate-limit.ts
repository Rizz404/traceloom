const WINDOW = 60_000;
const recent = new Map<string, number[]>();

/**
 * Throws when `key` was used more than `max` times in the last minute.
 * shortcut: counts in memory, move to the database when the app runs on more than one server
 */
export function limitRate(key: string, max: number, now = Date.now()): void {
  for (const [k, times] of recent) if (times.at(-1)! <= now - WINDOW) recent.delete(k);
  const times = (recent.get(key) ?? []).filter((t) => t > now - WINDOW);
  if (times.length >= max) throw new Error("Too many requests");
  recent.set(key, [...times, now]);
}
