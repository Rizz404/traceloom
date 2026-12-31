"use client";

import { useTranslations } from "next-intl";
import { type CSSProperties, useEffect, useState } from "react";

interface Frame {
  values: number[];
  text: "start" | "bigger" | "smaller" | "swapped" | "end";
  /** The two blocks being compared, the left one first. */
  pair?: [a: number, b: number];
  /** Blocks from this position on are in their final place. */
  sortedFrom: number;
}

/** Bubble sort, one frame per comparison and one per swap. */
function framesOf(values: number[]): Frame[] {
  const all = [...values];
  const frames: Frame[] = [{ values, text: "start", sortedFrom: all.length }];
  for (let end = all.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      const pair: [number, number] = [all[i], all[i + 1]];
      const bigger = pair[0] > pair[1];
      frames.push({ values: [...all], text: bigger ? "bigger" : "smaller", pair, sortedFrom: end + 1 });
      if (!bigger) continue;
      [all[i + 1], all[i]] = pair;
      swapped = true;
      frames.push({ values: [...all], text: "swapped", pair, sortedFrom: end + 1 });
    }
    if (!swapped) break;
  }
  return [...frames, { values: all, text: "end", sortedFrom: 0 }];
}

const frames = framesOf([5, 2, 4, 1, 3]);
const blocks = [1, 2, 3, 4, 5];
const FRAME_TIME = 1100;

export function SortBlocks() {
  const t = useTranslations("home.sort");
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ended = at === frames.length - 1;

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (ended) return setPlaying(false);
    const timer = setTimeout(() => setAt(at + 1), FRAME_TIME);
    return () => clearTimeout(timer);
  }, [playing, ended, at]);

  function toggle() {
    if (ended) setAt(0);
    setPlaying(!playing);
  }

  const { values, text, pair, sortedFrom } = frames[at];
  return (
    <div>
      <div className="sort-caption">
        <p>{t(text, { a: pair?.[0] ?? 0, b: pair?.[1] ?? 0 })}</p>
        <button type="button" onClick={toggle}>{t(playing ? "pause" : ended ? "again" : "play")}</button>
      </div>
      <ol className="sort" aria-hidden="true">
        {blocks.map((value) => {
          const place = values.indexOf(value);
          const on = pair?.includes(value);
          const done = place >= sortedFrom;
          return (
            <li key={value} style={{ "--value": value, "--at": place } as CSSProperties}>
              {on ? t(text === "swapped" ? "moved" : "compared") : done && t("sorted")}
              <b className={on ? "block on" : done ? "block done" : "block"}>{value}</b>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
