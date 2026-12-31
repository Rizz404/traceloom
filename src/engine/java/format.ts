import { unsupported } from "../errors";
import { fixed, scientific } from "./numbers";
import type { Runtime } from "./runtime";
import { Box, type Value } from "./values";

const SPEC = /%(\d+\$)?([-#+ 0,(]*)(\d+)?(?:\.(\d+))?([a-zA-Z%])?/g;

/** `String.format`. */
export function formatText(rt: Runtime, format: string, args: Value[]): string {
  let next = 0;
  let size = format.length;
  const text = format.replace(SPEC, (spec, position: string, flags: string, width: string, precision: string, conversion: string) => {
    if (!conversion) return rt.fail("UnknownFormatConversionException", `Conversion = '${format.slice(format.indexOf(spec) + 1)[0] ?? "%"}'`);
    const wide = Number(width ?? 0);
    rt.checkText(Math.max(wide, Number(precision ?? 0)));
    const isLeft = flags.includes("-");
    const pad = (s: string) => {
      rt.checkText((size += Math.max(wide, s.length)));
      return isLeft ? s.padEnd(wide) : s.padStart(wide);
    };
    if (conversion === "n") return "\n";
    if (conversion === "%") return pad("%");
    const type = conversion.toLowerCase();
    if (!"dsfcbxoeg".includes(type) || (conversion !== type && !"sbxe".includes(type))) return "hat".includes(type) ? unsupported(`%${conversion}`, rt.position) : rt.fail("UnknownFormatConversionException", `Conversion = '${conversion}'`);
    const at = position ? Number(position.slice(0, -1)) - 1 : next++;
    if (at >= args.length) return rt.fail("MissingFormatArgumentException", `Format specifier '${spec}'`);
    const v = args[at];
    const bad = (): never => rt.fail("IllegalFormatConversionException", `${type} != ${rt.classOf(v)?.fullName ?? "java.lang.Object"}`);
    const cut = (s: string) => (precision === undefined ? s : s.slice(0, Number(precision)));
    let out: string;
    if (type === "s") out = pad(cut(rt.toText(v)));
    else if (type === "b") out = pad(cut(String(v instanceof Box && v.kind === "Boolean" ? v.value : v !== null)));
    else if (v === null) out = pad("null");
    else if (type === "c") {
      if (!(v instanceof Box) || !["Character", "Integer", "Byte", "Short"].includes(v.kind)) return bad();
      out = pad(String.fromCodePoint(v.value as number));
    } else {
      if (!(v instanceof Box) || typeof v.value === "boolean" || v.kind === "Character") return bad();
      const isFloat = v.kind === "Double" || v.kind === "Float";
      if (isFloat !== "feg".includes(type)) return bad();
      const n = v.value;
      if (type === "x" || type === "o") {
        const bits = v.kind === "Long" ? 64 : v.kind === "Short" ? 16 : v.kind === "Byte" ? 8 : 32;
        const digits = BigInt.asUintN(bits, BigInt(n)).toString(type === "x" ? 16 : 8);
        const prefix = flags.includes("#") ? (type === "x" ? "0x" : "0") : "";
        out = pad(prefix + (flags.includes("0") ? digits.padStart(wide - prefix.length, "0") : digits));
      } else {
        if (type === "g") return unsupported("%g", rt.position);
        const isNegative = n < 0 || Object.is(n, -0);
        let body: string;
        if (isFloat && !Number.isFinite(n)) body = Number.isNaN(n) ? "NaN" : "Infinity";
        else if (type === "f") body = fixed(n as number, Number(precision ?? 6), v.kind === "Float");
        else if (type === "e") body = scientific(n as number, Number(precision ?? 6));
        else body = String(n).replace("-", "");
        if (flags.includes(",")) body = body.replace(/^\d+/, (d) => d.replace(/\B(?=(\d{3})+$)/g, ","));
        const [before, after] = Number.isNaN(n) ? ["", ""] : isNegative ? (flags.includes("(") ? ["(", ")"] : ["-", ""]) : [flags.includes("+") ? "+" : flags.includes(" ") ? " " : "", ""];
        if (flags.includes("0") && /\d/.test(body)) body = body.padStart(wide - before.length - after.length, "0");
        out = pad(before + body + after);
      }
    }
    return conversion === type ? out : out.toUpperCase();
  });
  rt.checkText(text.length);
  rt.tick(text.length >> 4);
  return text;
}
