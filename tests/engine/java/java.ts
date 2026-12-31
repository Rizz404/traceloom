import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const WANTED = 25;

const versionOf = (command: string): number => {
  const { stdout, stderr } = spawnSync(command, ["-version"], { encoding: "utf8" });
  return Number(/version "(\d+)/.exec(`${stdout}${stderr}`)?.[1] ?? 0);
};

/** GitHub runners have several versions of Java and name the path of each in a variable. */
function findJava(): string {
  const homes = [process.env.JAVA, process.env.JAVA_HOME_25_X64, process.env.JAVA_HOME_25_ARM64, process.env.JAVA_HOME].filter((h) => h !== undefined);
  const commands = [...homes.map((h) => (existsSync(join(h, "bin")) ? join(h, "bin", "java") : h)), "java"];
  const found = commands.find((c) => versionOf(c) >= WANTED);
  if (!found) throw new Error(`These tests need a JDK ${WANTED} or later: on the PATH, or its folder in JAVA_HOME_25_X64, JAVA_HOME or JAVA`);
  return found;
}

export interface Ran {
  /** What javac refuses, as `line: message` lines. */
  refused: string;
  output: string;
  /** `toString()` of an exception that nothing caught. */
  thrown: string;
}

/** Runs trusted test programs with the installed JDK, all in one process. */
export function runInJava(programs: string[]): Ran[] {
  const parts = programs.map((p) => Buffer.from(p, "utf8"));
  const size = (n: number) => {
    const b = Buffer.alloc(4);
    b.writeInt32BE(n);
    return b;
  };
  const input = Buffer.concat([size(parts.length), ...parts.flatMap((p) => [size(p.length), p])]);
  const driver = fileURLToPath(new URL("./Driver.java", import.meta.url));
  const { status, stdout, stderr, error } = spawnSync(findJava(), ["-XX:TieredStopAtLevel=1", "-XX:+UseSerialGC", driver], {
    input,
    maxBuffer: 100_000_000,
    timeout: 180_000,
  });
  if (status !== 0) throw new Error(`Java failed: ${error?.message ?? stderr}`);
  let at = 0;
  const next = () => {
    const length = stdout.readInt32BE(at);
    at += 4 + length;
    return stdout.toString("utf8", at - length, at);
  };
  return programs.map(() => ({ refused: next(), output: next(), thrown: next() }));
}
