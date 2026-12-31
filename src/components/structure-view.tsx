import { useTranslations } from "next-intl";
import { type CSSProperties, useId } from "react";
import type { Structure } from "@/engine/structures";
import { movesOf } from "./moves";

const UNIT = 66;
/** Half the size of a node block. */
const HALF = { x: 21, y: 17 };
const SIDE = 5;
const MARGIN = 36;

interface Props {
  structure: Structure;
  /** The same structure one step earlier, to show what changed. */
  before?: Structure;
  /** Restarts the motion of a block that changes again in the next step. */
  step: number;
}

type NodesView = Extract<Structure, { kind: "nodes" }>;

/** Draws one data structure. The variable list next to it already gives the same values as text. */
export function StructureView({ structure, before, step }: Props) {
  const t = useTranslations("stepper");
  return (
    <figure className="structure">
      <figcaption>
        <code>{structure.name}</code>
        {structure.cut && <span className="quiet"> {t("cutStructure")}</span>}
      </figcaption>
      <div className="structure-body" aria-hidden="true">
        {structure.kind === "cells" && (
          <Cells cells={structure.cells} before={before?.kind === "cells" ? before.cells : undefined} step={step} />
        )}
        {structure.kind === "pairs" && (
          <ul className="cells">
            {structure.pairs.map(([key, value], i) => {
              const fresh = before?.kind === "pairs" && !before.pairs.some(([k, v]) => k === key && v === value);
              return (
                <li key={i}>
                  <small>{key}</small>
                  <span key={fresh ? step : "still"} className={fresh ? "fresh" : undefined}>{value}</span>
                </li>
              );
            })}
          </ul>
        )}
        {structure.kind === "table" && (
          <table className="grid">
            <tbody>
              {structure.rows.map((row, r) => (
                <tr key={r}>
                  <th>{r}</th>
                  {row.map((cell, c) => {
                    const fresh = before?.kind === "table" && before.rows[r]?.[c] !== cell;
                    return <td key={fresh ? `${c} ${step}` : c} className={fresh ? "fresh" : undefined}>{cell}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {structure.kind === "nodes" && (
          <Nodes nodes={structure.nodes} edges={structure.edges} before={before?.kind === "nodes" ? before.nodes : undefined} step={step} />
        )}
      </div>
    </figure>
  );
}

function Cells({ cells, before, step }: { cells: string[]; before?: string[]; step: number }) {
  const moves = movesOf(cells, before);
  return (
    // Equal widths, so a block can slide by a number of cells.
    <ol className="cells" style={{ "--chars": Math.max(...cells.map((c) => c.length)) } as CSSProperties}>
      {cells.map((cell, i) => {
        const move = moves[i];
        return (
          <li key={i}>
            <span
              key={move === undefined ? "still" : step}
              className={move === undefined ? undefined : move === "new" ? "fresh" : "moved"}
              style={typeof move === "number" ? ({ "--cells": move } as CSSProperties) : undefined}
            >
              {cell}
            </span>
            <small>{i}</small>
          </li>
        );
      })}
    </ol>
  );
}

function Nodes({ nodes, edges, before, step }: Pick<NodesView, "nodes" | "edges"> & { before?: NodesView["nodes"]; step: number }) {
  const arrow = useId();
  const at = nodes.map((n) => ({ x: MARGIN + n.x * UNIT, y: MARGIN + n.y * UNIT }));
  const width = Math.max(...at.map((p) => p.x)) + MARGIN;
  const height = Math.max(...at.map((p) => p.y)) + MARGIN + 6;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M0 0 8 4 0 8z" className="arrow" />
      </marker>
      {edges.map(({ from, to, label, directed }, i) => {
        const [a, b] = [at[from], at[to]];
        const marker = directed ? `url(#${arrow})` : undefined;
        if (from === to)
          return <circle key={i} className="edge" cx={a.x + HALF.x} cy={a.y - HALF.y} r="9" />;
        const distance = Math.hypot(b.x - a.x, b.y - a.y);
        const [ux, uy] = [(b.x - a.x) / distance, (b.y - a.y) / distance];
        // From the middle of a block to its border, in the direction of the edge.
        const border = Math.min(HALF.x / Math.abs(ux), HALF.y / Math.abs(uy)) + 1;
        const twoWay = directed && edges.some((e) => e.from === to && e.to === from);
        const passesNodes = a.y === b.y && at.some((p) => p.y === a.y && (p.x - a.x) * (p.x - b.x) < 0);
        const bend = passesNodes ? 24 : twoWay ? 12 : 0;
        const start = { x: a.x + ux * border, y: a.y + uy * border };
        const end = { x: b.x - ux * border, y: b.y - uy * border };
        const middle = { x: (a.x + b.x) / 2 - uy * bend, y: (a.y + b.y) / 2 + ux * bend };
        // Near the start, because the middles of crossing edges are the same point.
        const text = { x: a.x + (b.x - a.x) * 0.36 - uy * (bend + 9), y: a.y + (b.y - a.y) * 0.36 + ux * (bend + 9) + 4 };
        return (
          <g key={i}>
            <path
              className="edge"
              d={`M${start.x} ${start.y}Q${middle.x} ${middle.y} ${end.x} ${end.y}`}
              markerEnd={marker}
            />
            {label && <text className="edge-label" x={text.x} y={text.y}>{label}</text>}
          </g>
        );
      })}
      {nodes.map(({ label, names }, i) => {
        const { x, y } = at[i];
        const same = before?.filter((n) => n.label === label);
        // New in the drawing, or a variable has just arrived here.
        const fresh = same && (!same.length || names.some((name) => !same.some((n) => n.names.includes(name))));
        return (
          <g key={fresh ? `${i} ${step}` : i} className={[names.length && "named", fresh && "fresh"].filter(Boolean).join(" ") || undefined}>
            <rect className="side" x={x - HALF.x} y={y - HALF.y} width={HALF.x * 2} height={HALF.y * 2} rx="5" />
            <rect className="node" x={x - HALF.x} y={y - HALF.y} width={HALF.x * 2 - SIDE} height={HALF.y * 2} rx="5" />
            <text x={x - SIDE / 2} y={y + 5}>{label.length > 4 ? `${label.slice(0, 3)}.` : label}</text>
            {names.length > 0 && <text className="names" x={x} y={y + HALF.y + 14}>{names.join(", ")}</text>}
          </g>
        );
      })}
    </svg>
  );
}
