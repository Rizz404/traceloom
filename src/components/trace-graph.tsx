"use client";

import { useEffect, useRef } from "react";

const X = 44;
const Y = 34;
const LEFT = 40;
const TOP = 26;

const cx = (step: number) => LEFT + step * X + X / 2;
const cy = (line: number) => TOP + (line - 1) * Y + Y / 2;
const points = (path: number[], offset: number) =>
  path.map((line, step) => `${cx(step)},${cy(line) + offset}`).join(" ");

interface Props {
  program: number[];
  learner: number[];
  lineCount: number;
  /** Zero-based step under the cursor. */
  step: number;
  /** First step where the paths differ, or -1. */
  partsAt: number;
  label: string;
}

export function TraceGraph({ program, learner, lineCount, step, partsAt, label }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const lineNumbers = useRef<SVGGElement>(null);
  const steps = Math.max(program.length, learner.length);
  const width = LEFT + steps * X + 8;
  const height = TOP + lineCount * Y + 8;

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = (cx(step) / width) * el.scrollWidth - el.clientWidth / 2;
  }, [step, width]);

  /** Keeps the line numbers in view while the steps scroll. */
  function pinLineNumbers(el: HTMLDivElement) {
    lineNumbers.current?.setAttribute("transform", `translate(${(el.scrollLeft / el.scrollWidth) * width} 0)`);
  }

  return (
    <div className="graph" ref={scroller} onScroll={(e) => pinLineNumbers(e.currentTarget)} role="region" aria-label={label} tabIndex={0}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ minWidth: width }} aria-hidden="true">
        <rect className="graph-cursor" x={LEFT + step * X} y={TOP - 4} width={X} height={lineCount * Y + 8} rx="4" />
        {Array.from({ length: steps }, (_, s) => (
          <g key={s}>
            <line className="graph-grid" x1={cx(s)} x2={cx(s)} y1={TOP} y2={TOP + lineCount * Y} />
            <text x={cx(s)} y="16" textAnchor="middle">{s + 1}</text>
          </g>
        ))}
        {Array.from({ length: lineCount }, (_, l) => (
          <line key={l} className="graph-grid" x1={LEFT} x2={width - 8} y1={cy(l + 1)} y2={cy(l + 1)} />
        ))}
        <polyline className="graph-program" points={points(program, 0)} />
        <polyline className="graph-learner" points={points(learner, 4)} />
        {partsAt > 0 && (
          <circle className="graph-part" cx={cx(partsAt - 1)} cy={cy(program[partsAt - 1])} r="9" />
        )}
        <g ref={lineNumbers}>
          <rect className="graph-gutter" width={LEFT - 6} height={height} />
          {Array.from({ length: lineCount }, (_, l) => (
            <text key={l} x={LEFT - 12} y={cy(l + 1) + 5} textAnchor="end">{l + 1}</text>
          ))}
        </g>
      </svg>
    </div>
  );
}
