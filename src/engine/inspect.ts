import { unsupported } from "./errors";
import {
  Arr,
  Cls,
  ErrObj,
  errorText,
  Fn,
  IterObj,
  MapObj,
  Native,
  Obj,
  SetObj,
  type Value,
} from "./values";

// Mirrors the defaults console.log uses in Node: util.inspect with depth 2,
// compact 3 and breakLength 80. tests/engine/parity.test.ts compares the two.
const DEPTH = 2;
const COMPACT = 3;
const BREAK_LENGTH = 80;
const MAX_ITEMS = 100;

interface Context {
  seen: Obj[];
  circular: Map<Obj, number>;
  indent: number;
  currentDepth: number;
  tick: () => void;
}

const escapes: Record<string, string> = {
  "\n": "\\n",
  "\t": "\\t",
  "\b": "\\b",
  "\f": "\\f",
  "\r": "\\r",
  "\v": "\\x0B",
  "\\": "\\\\",
};

export function quote(s: string): string {
  let q = "'";
  if (s.includes("'")) {
    if (!s.includes('"')) q = '"';
    else if (!s.includes("`") && !s.includes("${")) q = "`";
  }
  // eslint-disable-next-line no-control-regex
  const body = s.replace(/[\x00-\x1f\\\x7f-\x9f']/g, (c) =>
    c === "'"
      ? q === "'"
        ? "\\'"
        : c
      : (escapes[c] ?? `\\x${c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`),
  );
  return q + body + q;
}

const formatKey = (key: string) => (/^[a-zA-Z_][a-zA-Z_0-9]*$/.test(key) ? key : quote(key));

/** How console.log prints one argument. */
export function inspect(value: Value, tick: () => void = () => {}): string {
  if (typeof value === "string") return value;
  return format(value, { seen: [], circular: new Map(), indent: 0, currentDepth: 0, tick }, 0);
}

function format(value: Value, ctx: Context, depth: number): string {
  ctx.tick();
  if (typeof value === "string") return quote(value);
  if (!(value instanceof Obj)) return Object.is(value, -0) ? "-0" : String(value);
  if (ctx.seen.includes(value)) {
    if (!ctx.circular.has(value)) ctx.circular.set(value, ctx.circular.size + 1);
    return `[Circular *${ctx.circular.get(value)}]`;
  }

  const keys = Object.keys(value.props);
  let base = "";
  let open = "{";
  let close = "}";
  let name = value.cls?.name ?? "Object";
  let empty = keys.length === 0;

  if (value instanceof Arr) {
    [name, open, close] = ["Array", "[", "]"];
    empty = value.items.length === 0;
  } else if (value instanceof MapObj) {
    name = "Map";
    open = `Map(${value.entries.size}) {`;
    empty = value.entries.size === 0;
  } else if (value instanceof SetObj) {
    name = "Set";
    open = `Set(${value.values.size}) {`;
    empty = value.values.size === 0;
  } else if (value instanceof ErrObj) {
    // shortcut: Node also prints the stack, add one when lessons need it
    return depth ? `[${errorText(value)}]` : errorText(value);
  } else if (value instanceof Fn || value instanceof Native) {
    return value.name ? `[Function: ${value.name}]` : "[Function (anonymous)]";
  } else if (value instanceof Cls) {
    base = `[class ${value.name || "(anonymous)"}${value.parent ? ` extends ${value.parent.name}` : ""}]`;
    if (empty) return base;
  } else if (value instanceof IterObj || value.builtin) {
    unsupported(`printing ${value.builtin || "an iterator"}`);
  } else if (value.cls) open = `${name} {`;

  if (empty) return open + close;
  if (depth > DEPTH) return `[${name}]`;

  ctx.seen.push(value);
  ctx.currentDepth = depth;
  const nested = (v: Value) => {
    ctx.indent += 2;
    const text = format(v, ctx, depth + 1);
    ctx.indent -= 2;
    return text;
  };
  const more = (total: number) =>
    total > MAX_ITEMS
      ? [`... ${total - MAX_ITEMS} more item${total - MAX_ITEMS > 1 ? "s" : ""}`]
      : [];
  let output: string[];
  if (value instanceof Arr) output = formatItems(value.items, nested);
  else if (value instanceof MapObj)
    output = [...value.entries]
      .slice(0, MAX_ITEMS)
      .map(([k, v]) => `${nested(k)} => ${nested(v)}`)
      .concat(more(value.entries.size));
  else if (value instanceof SetObj)
    output = [...value.values].slice(0, MAX_ITEMS).map(nested).concat(more(value.values.size));
  else output = keys.map((k) => `${formatKey(k)}: ${nested(value.props[k])}`);
  ctx.seen.pop();

  const ref = ctx.circular.get(value);
  if (ref !== undefined) base = base ? `<ref *${ref}> ${base}` : `<ref *${ref}>`;
  return layout(ctx, output, base, open, close, depth, value);
}

function formatItems(items: Value[], nested: (v: Value) => string): string[] {
  const output: string[] = [];
  let i = 0;
  while (i < items.length && output.length < MAX_ITEMS) {
    if (i in items) {
      output.push(nested(items[i++]));
      continue;
    }
    const from = i;
    while (i < items.length && !(i in items)) i++;
    output.push(`<${i - from} empty item${i - from > 1 ? "s" : ""}>`);
  }
  const rest = items.length - i;
  if (rest > 0) output.push(`... ${rest} more item${rest > 1 ? "s" : ""}`);
  return output;
}

function layout(
  ctx: Context,
  output: string[],
  base: string,
  open: string,
  close: string,
  depth: number,
  value: Obj,
): string {
  const prefix = base ? `${base} ` : "";
  const entries = output.length;
  if (value instanceof Arr && entries > 6) output = group(ctx, output, value.items);
  if (ctx.currentDepth - depth < COMPACT && entries === output.length) {
    const start = output.length + ctx.indent + open.length + base.length + 10;
    const total = output.reduce((sum, s) => sum + s.length, output.length + start);
    const line = output.join(", ");
    if (total <= BREAK_LENGTH && !line.includes("\n")) return `${prefix}${open} ${line} ${close}`;
  }
  const indentation = `\n${" ".repeat(ctx.indent)}`;
  return `${prefix}${open}${indentation}  ${output.join(`,${indentation}  `)}${indentation}${close}`;
}

/** Long arrays are printed in aligned columns. */
function group(ctx: Context, output: string[], items: Value[]): string[] {
  const hasMore = items.length > MAX_ITEMS && output.length > MAX_ITEMS;
  const count = hasMore ? output.length - 1 : output.length;
  const gap = 2;
  const lengths = output.slice(0, count).map((s) => s.length);
  const total = lengths.reduce((sum, n) => sum + n + gap, 0);
  const longest = Math.max(...lengths);
  const cell = longest + gap;
  if (cell * 3 + ctx.indent >= BREAK_LENGTH || (total / cell <= 5 && longest > 6)) return output;

  const bias = Math.sqrt(cell - total / output.length);
  const biased = Math.max(cell - 3 - bias, 1);
  const columns = Math.min(
    Math.round(Math.sqrt(2.5 * biased * count) / biased),
    Math.floor((BREAK_LENGTH - ctx.indent) / cell),
    COMPACT * 4,
    15,
  );
  if (columns <= 1) return output;

  const widths = Array.from({ length: columns }, (_, c) => {
    let width = 0;
    for (let i = c; i < count; i += columns) width = Math.max(width, lengths[i]);
    return width + gap;
  });
  const numeric = output.every((_, i) => typeof items[i] === "number");
  const rows: string[] = [];
  for (let i = 0; i < count; i += columns) {
    const end = Math.min(i + columns, count);
    let row = "";
    for (let j = i; j < end - 1; j++) {
      const text = `${output[j]}, `;
      row += numeric ? text.padStart(widths[j - i]) : text.padEnd(widths[j - i]);
    }
    const last = output[end - 1];
    rows.push(row + (numeric ? last.padStart(widths[end - 1 - i] - gap) : last));
  }
  if (hasMore) rows.push(output[count]);
  return rows;
}
