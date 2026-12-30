export type Formula = (n: number) => number;

/**
 * Reads a formula in `n` such as `2n+1`, `n²`, `n(n+1)/2` or `log n`.
 * `log` is base 2. Returns null when the text is not a formula.
 */
export function parseFormula(text: string): Formula | null {
  const source = text
    .toLowerCase()
    .replaceAll("²", "^2")
    .replaceAll("³", "^3")
    .replaceAll("**", "^")
    .replace(/[×·]/g, "*")
    .replaceAll("−", "-");
  const tokens = source.match(/\d+(?:\.\d+)?|log2|log|floor|n|[-+*/^()]|\S/g) ?? [];
  // Far above any real answer, far below what recursion can take.
  if (tokens.length > 200) return null;
  let at = 0;
  const take = (token: string) => tokens[at] === token && Boolean(++at);

  function sum(): Formula {
    let left = product();
    for (;;) {
      const a = left;
      if (take("+")) {
        const b = product();
        left = (n) => a(n) + b(n);
      } else if (take("-")) {
        const b = product();
        left = (n) => a(n) - b(n);
      } else return left;
    }
  }

  function product(): Formula {
    let left = unary();
    for (;;) {
      const a = left;
      if (take("/")) {
        const b = unary();
        left = (n) => a(n) / b(n);
      } else if (take("*") || /^(n|\(|log|log2|floor)$/.test(tokens[at] ?? "")) {
        const b = unary();
        left = (n) => a(n) * b(n);
      } else return left;
    }
  }

  function unary(): Formula {
    if (!take("-")) return power();
    const a = unary();
    return (n) => -a(n);
  }

  function power(): Formula {
    const base = atom();
    if (!take("^")) return base;
    const exponent = unary();
    return (n) => base(n) ** exponent(n);
  }

  function atom(): Formula {
    const token = tokens[at++];
    if (token === "n") return (n) => n;
    if (token === "log" || token === "log2" || token === "floor") {
      const a = atom();
      return token === "floor" ? (n) => Math.floor(a(n)) : (n) => Math.log2(a(n));
    }
    if (token === "(") {
      const a = sum();
      if (!take(")")) throw new SyntaxError("missing )");
      return a;
    }
    if (token === undefined || !/^\d/.test(token)) throw new SyntaxError("not a formula");
    const value = Number(token);
    return () => value;
  }

  try {
    const formula = sum();
    return at === tokens.length ? formula : null;
  } catch (e) {
    if (e instanceof SyntaxError) return null;
    throw e;
  }
}

export const sameNumber = (a: number, b: number): boolean =>
  Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
