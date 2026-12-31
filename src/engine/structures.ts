import type { HeapObject, Snap, State } from "./trace";
import { writeValue } from "./view";

const MAX_ITEMS = 40;
const MAX_VERTICES = 12;
const MAX_TEXT = 12;

export interface DrawnNode {
  label: string;
  /** Position in grid units. */
  x: number;
  y: number;
  /** Variables that point at this node. */
  names: string[];
}

export interface DrawnEdge {
  from: number;
  to: number;
  label?: string;
  directed: boolean;
}

/** A data structure ready to draw. `cut` means that only its first part is here. */
export type Structure = { name: string; cut: boolean } & (
  | { kind: "cells"; cells: string[] }
  | { kind: "pairs"; pairs: [string, string][] }
  | { kind: "table"; rows: string[][] }
  | { kind: "nodes"; nodes: DrawnNode[]; edges: DrawnEdge[] }
);

interface Link {
  to: number;
  side?: "left" | "right";
  label?: string;
}

const isRef = (v: Snap): v is { ref: number } => typeof v === "object" && v !== null && "ref" in v;
const isIndex = (v: Snap, length: number): v is number => Number.isInteger(v) && Number(v) >= 0 && Number(v) < length;

export function structuresOf(variables: { name: string; value: Snap }[], state: State): Structure[] {
  const heap = new Map(state.heap.map((o) => [o.id, o]));
  const names = new Map<number, string[]>();
  for (const { name, value } of variables) {
    if (!isRef(value)) continue;
    const known = names.get(value.ref) ?? [];
    if (!known.includes(name)) names.set(value.ref, [...known, name]);
  }

  const python = state.language === "python";
  const java = state.language === "java";
  const go = state.language === "go";
  /** Fields of Go may begin with a capital. */
  const plain = (key: Snap) => (go && typeof key === "string" ? key.toLowerCase() : key);
  /** Go stores the letters of a trie as numbers. */
  const letter = (map: HeapObject, key: Snap) => {
    if (go && map.name === "rune") return String.fromCodePoint(Number(key));
    return java ? writeValue(key, state).replace(/^['"]|['"]$/g, "") : String(key);
  };
  /** A slice or map of Go that was never made. */
  const isEmpty = (v: Snap) => go && typeof v === "object" && v !== null && "text" in v && /^(map)?\[\]$/.test(v.text);
  /** A Python program may also build its nodes from dicts. */
  const isObject = (o: HeapObject | undefined): o is HeapObject =>
    o?.kind === "object" || (python && o?.kind === "map");

  /** The nodes an object points at, or null when it is not a node of a list or tree. */
  function linksOf(object: HeapObject | undefined): Link[] | null {
    if (!isObject(object)) return null;
    const links: Link[] = [];
    let isNode = false;
    for (const [name, value] of object.entries ?? []) {
      const key = plain(name);
      if (typeof key !== "string" || !["next", "left", "right", "children", "kids"].includes(key)) continue;
      if (value !== null && value !== undefined && !isRef(value) && !isEmpty(value)) return null;
      isNode = true;
      if (!isRef(value)) continue;
      const target = heap.get(value.ref);
      const side = key === "left" || key === "right" ? key : undefined;
      if (target?.items)
        for (const [i, item] of target.items.entries())
          // An array of 26 children has a place for each letter.
          isRef(item) && links.push({ to: item.ref, ...((java || go) && target.items.length === 26 && { label: String.fromCharCode(97 + i) }) });
      else if (!isObject(target) || (!side && !target.entries?.some(([k]) => plain(k) === key)))
        // The children of a trie node, by letter.
        for (const [k, v] of target?.entries ?? []) isRef(v) && links.push({ to: v.ref, label: letter(target!, k) });
      else links.push({ to: value.ref, side });
    }
    return isNode ? links : null;
  }

  function labelOf(object: HeapObject): string {
    const entries = new Map((object.entries ?? []).map(([k, v]) => [plain(k), v]));
    for (const key of ["value", "v", "val", "name", ...(python || java || go ? ["data", "key"] : [])]) if (entries.has(key)) return short(entries.get(key), state);
    const ends = python ? ["is_end", "is_word"] : java ? ["isEnd", "isWord"] : go ? ["isend", "isword", "word"] : [];
    return ["end", ...ends].some((key) => entries.get(key) === true) ? "✓" : "";
  }

  const drawn: Structure[] = [];
  const nodeRefs: number[] = [];
  for (const [ref, own] of names) {
    const object = heap.get(ref);
    if (!object) continue;
    const name = own.join(", ");
    if (linksOf(object)) nodeRefs.push(ref);
    else if (object.kind === "map") {
      const entries = object.entries ?? [];
      const pairs = entries.slice(0, MAX_ITEMS).map(([k, v]): [string, string] => [short(k, state), short(v, state)]);
      if (pairs.length) drawn.push({ name, kind: "pairs", pairs, cut: entries.length > MAX_ITEMS });
    } else if (object.items?.length) drawn.push(...arrayViews(name, own, object.items));
  }

  function arrayViews(name: string, own: string[], items: Snap[]): Structure[] {
    const rows = items.map((v) => (isRef(v) ? heap.get(v.ref)?.items : isEmpty(v) ? [] : undefined));
    const called = (pattern: RegExp) => own.some((n) => pattern.test(n));
    if (rows.every((r) => r !== undefined)) {
      const graph = called(/^(graph|adj\w*|next)$/i) ? graphView(name, rows, heap, state) : null;
      if (graph) return [graph];
      const cut = rows.length > MAX_ITEMS || rows.some((r) => r.length > MAX_ITEMS);
      const text = rows.slice(0, MAX_ITEMS).map((r) => r.slice(0, MAX_ITEMS).map((v) => short(v, state)));
      return [{ name, kind: "table", rows: text, cut }];
    }
    const cells = items.slice(0, MAX_ITEMS).map((v) => {
      const node = isRef(v) ? heap.get(v.ref) : undefined;
      return (node && linksOf(node) && labelOf(node)) || short(v, state);
    });
    const list: Structure = { name, kind: "cells", cells, cut: items.length > MAX_ITEMS };
    if (called(/heap/i) && items.length <= MAX_ITEMS)
      return [treeOfParents(name, cells, items.map((_, i) => Math.floor((i - 1) / 2)), true), list];
    if (called(/^parents?$/) && items.length <= MAX_ITEMS && items.every((v) => v === -1 || isIndex(v, items.length)))
      return [treeOfParents(name, items.map((_, i) => String(i)), items as number[], false), list];
    return [list];
  }

  return [...linkedViews(nodeRefs), ...drawn];

  /** Lists and trees. Variables that point into the same structure share one drawing. */
  function linkedViews(starts: number[]): Structure[] {
    const links = new Map<number, Link[]>();
    const neighbors = new Map<number, number[]>();
    const queue = [...starts];
    let cut = false;
    for (let head = 0; head < queue.length; head++) {
      const ref = queue[head];
      if (links.has(ref)) continue;
      if (links.size === MAX_ITEMS) {
        cut = true;
        break;
      }
      const own = (linksOf(heap.get(ref)) ?? []).filter((l) => isObject(heap.get(l.to)));
      links.set(ref, own);
      for (const { to } of own) {
        neighbors.set(ref, [...(neighbors.get(ref) ?? []), to]);
        neighbors.set(to, [...(neighbors.get(to) ?? []), ref]);
        queue.push(to);
      }
    }

    const views: Structure[] = [];
    const grouped = new Set<number>();
    for (const start of links.keys()) {
      if (grouped.has(start)) continue;
      const group = [start];
      grouped.add(start);
      for (const ref of group)
        for (const to of neighbors.get(ref) ?? [])
          if (links.has(to) && !grouped.has(to)) {
            grouped.add(to);
            group.push(to);
          }
      views.push(linkedView(group, links, cut));
    }
    return views;
  }

  function linkedView(group: number[], links: Map<number, Link[]>, cut: boolean): Structure {
    const inside = (ref: number) => (links.get(ref) ?? []).filter((l) => links.has(l.to));
    const targets = new Set(group.flatMap((ref) => inside(ref).map((l) => l.to)));
    const roots = [...group.filter((ref) => !targets.has(ref)), ...group];
    const isTree = group.some((ref) => inside(ref).length > 1 || inside(ref).some((l) => l.side || l.label !== undefined));
    const place = new Map<number, { x: number; y: number }>();
    const letters = new Map(group.flatMap((ref) => inside(ref).map((l) => [l.to, l.label] as const)));

    if (isTree) {
      let column = 0;
      const visit = (ref: number, y: number) => {
        if (place.has(ref)) return;
        const at = { x: 0, y };
        place.set(ref, at);
        const own = inside(ref);
        if (own.some((l) => l.side)) {
          for (const l of own) if (l.side === "left") visit(l.to, y + 1);
          at.x = column++;
          for (const l of own) if (l.side !== "left") visit(l.to, y + 1);
          return;
        }
        for (const l of own) visit(l.to, y + 1);
        const below = own.map((l) => place.get(l.to)!.x);
        at.x = below.length ? (Math.min(...below) + Math.max(...below)) / 2 : column++;
      };
      for (const root of roots) visit(root, 0);
    } else {
      let row = 0;
      for (const root of roots) {
        if (place.has(root)) continue;
        let x = 0;
        for (let ref: number | undefined = root; ref !== undefined && !place.has(ref); ref = inside(ref)[0]?.to)
          place.set(ref, { x: x++, y: row });
        row++;
      }
    }

    const order = [...place.keys()];
    const nodes = order.map((ref) => {
      const label = `${letters.get(ref) ?? ""}${labelOf(heap.get(ref)!)}`;
      return { label, ...place.get(ref)!, names: names.get(ref) ?? [] };
    });
    const edges = order.flatMap((ref, from) => inside(ref).map((l) => ({ from, to: order.indexOf(l.to), directed: true })));
    const name = [...new Set(order.flatMap((ref) => names.get(ref) ?? []))].join(", ");
    return { name, kind: "nodes", nodes, edges, cut };
  }
}

const short = (value: Snap, state: State): string => {
  const text = writeValue(value, state);
  return text.length > MAX_TEXT ? `${text.slice(0, MAX_TEXT - 1)}…` : text;
};

/** An adjacency list, or null when its rows do not hold vertex numbers. */
function graphView(name: string, rows: Snap[][], heap: Map<number, HeapObject>, state: State): Structure | null {
  if (rows.length > MAX_VERTICES) return null;
  const edges: DrawnEdge[] = [];
  for (const [from, row] of rows.entries())
    for (const item of row) {
      const pair = isRef(item) ? heap.get(item.ref)?.items : undefined;
      const to = pair ? pair[0] : item;
      if (!isIndex(to, rows.length) || (pair && pair.length !== 2)) return null;
      edges.push({ from, to, directed: true, ...(pair && { label: short(pair[1], state) }) });
    }
  const has = (a: DrawnEdge) => edges.some((b) => b.from === a.to && b.to === a.from && b.label === a.label);
  const undirected = edges.length > 0 && edges.every(has);
  const nodes = rows.map((_, i) => {
    const angle = (2 * Math.PI * i) / rows.length - Math.PI / 2;
    const radius = rows.length === 1 ? 0 : Math.max(1, rows.length / 4);
    return { label: String(i), x: radius * (1 + Math.cos(angle)), y: radius * (1 + Math.sin(angle)), names: [] };
  });
  return {
    name,
    kind: "nodes",
    nodes,
    edges: undirected ? edges.filter((e) => e.from <= e.to).map((e) => ({ ...e, directed: false })) : edges,
    cut: false,
  };
}

/** A tree from an array of parent positions. A node is a root when its parent is -1 or itself. */
function treeOfParents(name: string, labels: string[], parents: number[], binary: boolean): Structure {
  const isRoot = (i: number) => parents[i] < 0 || parents[i] === i;
  const nodes: DrawnNode[] = labels.map((label) => ({ label, x: 0, y: 0, names: [] }));
  const placed = new Set<number>();
  let column = 0;
  const visit = (i: number, y: number) => {
    if (placed.has(i)) return;
    placed.add(i);
    nodes[i].y = y;
    const below = labels.flatMap((_, k) => (!isRoot(k) && parents[k] === i ? [k] : []));
    if (binary) {
      if (below[0] !== undefined) visit(below[0], y + 1);
      nodes[i].x = column++;
      if (below[1] !== undefined) visit(below[1], y + 1);
      return;
    }
    for (const k of below) visit(k, y + 1);
    const xs = below.map((k) => nodes[k].x);
    nodes[i].x = xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : column++;
  };
  for (const [i] of labels.entries()) if (isRoot(i)) visit(i, 0);
  // Only a parent array that is still being filled can hold a cycle.
  for (const [i] of labels.entries()) visit(i, 0);
  const edges = labels.flatMap((_, i) => (isRoot(i) ? [] : [{ from: i, to: parents[i], directed: !binary }]));
  return { name, kind: "nodes", nodes, edges, cut: false };
}
