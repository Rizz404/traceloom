import { useTranslations } from "next-intl";
import { useId } from "react";
import type { Structure } from "@/engine/structures";

const UNIT = 62;
const RADIUS = 18;
const MARGIN = 34;

/** Draws one data structure. The variable list next to it already gives the same values as text. */
export function StructureView({ structure }: { structure: Structure }) {
  const t = useTranslations("stepper");
  return (
    <figure className="structure">
      <figcaption>
        <code>{structure.name}</code>
        {structure.cut && <span className="quiet"> {t("cutStructure")}</span>}
      </figcaption>
      <div className="structure-body" aria-hidden="true">
        {structure.kind === "cells" && (
          <ol className="cells">
            {structure.cells.map((cell, i) => (
              <li key={i}>
                <span>{cell}</span>
                <small>{i}</small>
              </li>
            ))}
          </ol>
        )}
        {structure.kind === "pairs" && (
          <ul className="cells">
            {structure.pairs.map(([key, value], i) => (
              <li key={i}>
                <small>{key}</small>
                <span>{value}</span>
              </li>
            ))}
          </ul>
        )}
        {structure.kind === "table" && (
          <table className="grid">
            <tbody>
              {structure.rows.map((row, r) => (
                <tr key={r}>
                  <th>{r}</th>
                  {row.map((cell, c) => (
                    <td key={c}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {structure.kind === "nodes" && <Nodes nodes={structure.nodes} edges={structure.edges} />}
      </div>
    </figure>
  );
}

function Nodes({ nodes, edges }: Omit<Extract<Structure, { kind: "nodes" }>, "kind" | "name" | "cut">) {
  const arrow = useId();
  const at = nodes.map((n) => ({ x: MARGIN + n.x * UNIT, y: MARGIN + n.y * UNIT }));
  const width = Math.max(...at.map((p) => p.x)) + MARGIN;
  const height = Math.max(...at.map((p) => p.y)) + MARGIN + 6;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 8 4 0 8z" className="arrow" />
      </marker>
      {edges.map(({ from, to, label, directed }, i) => {
        const [a, b] = [at[from], at[to]];
        const marker = directed ? `url(#${arrow})` : undefined;
        if (from === to)
          return <circle key={i} className="edge" cx={a.x + RADIUS} cy={a.y - RADIUS} r="9" />;
        const distance = Math.hypot(b.x - a.x, b.y - a.y);
        const [ux, uy] = [(b.x - a.x) / distance, (b.y - a.y) / distance];
        const twoWay = directed && edges.some((e) => e.from === to && e.to === from);
        const passesNodes = a.y === b.y && at.some((p) => p.y === a.y && (p.x - a.x) * (p.x - b.x) < 0);
        const bend = passesNodes ? 24 : twoWay ? 12 : 0;
        const start = { x: a.x + ux * RADIUS, y: a.y + uy * RADIUS };
        const end = { x: b.x - ux * RADIUS, y: b.y - uy * RADIUS };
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
      {nodes.map(({ label, names }, i) => (
        <g key={i}>
          <circle className={names.length ? "node named" : "node"} cx={at[i].x} cy={at[i].y} r={RADIUS} />
          <text x={at[i].x} y={at[i].y + 5}>{label.length > 4 ? `${label.slice(0, 3)}…` : label}</text>
          {names.length > 0 && <text className="names" x={at[i].x} y={at[i].y + RADIUS + 14}>{names.join(", ")}</text>}
        </g>
      ))}
    </svg>
  );
}
