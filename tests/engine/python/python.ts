import { spawnSync } from "node:child_process";

const command = process.env.PYTHON ?? (process.platform === "win32" ? "python" : "python3");

// Checks the version first, because messages and set order changed before 3.12.
const driver = `
import contextlib, io, json, sys
assert sys.version_info >= (3, 12), "needs Python 3.12 or later, found " + sys.version
results = []
for code in json.load(sys.stdin):
    out = io.StringIO()
    error = None
    with contextlib.redirect_stdout(out):
        try:
            exec(compile(code, "program", "exec"), {"__name__": "__main__"})
        except Exception as e:
            error = f"{type(e).__name__}: {e}"
    results.append({"output": out.getvalue(), "error": error})
json.dump(results, sys.stdout)
`;

/** Runs trusted test programs with the installed Python. Fails when there is none. */
export function runInPython(programs: string[]): { output: string; error: string | null }[] {
  const { status, stdout, stderr, error } = spawnSync(command, ["-I", "-X", "utf8", "-W", "ignore", "-c", driver], {
    input: JSON.stringify(programs),
    encoding: "utf8",
    maxBuffer: 50_000_000,
  });
  if (status !== 0) throw new Error(`These tests need Python 3.12 or later as "${command}": ${error?.message ?? stderr}`);
  return JSON.parse(stdout);
}

/** The text Python prints ends every line; the engine keeps lines apart. */
export const printed = (output: string[]): string => output.map((line) => `${line}\n`).join("");
