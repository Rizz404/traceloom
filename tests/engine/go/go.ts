import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const command = process.env.GO ?? "go";

// Every program becomes a package of one binary, because linking takes longest.
const driver = (count: number) => `package main

import (
	"encoding/json"
	"fmt"
	"io"
	"os"
${Array.from({ length: count }, (_, i) => `\tp${i} "corpus/p${i}"`).join("\n")}
)

type result struct {
	Output string  \`json:"output"\`
	Error  *string \`json:"error"\`
}

func run(program func()) (r result) {
	stdout := os.Stdout
	read, write, err := os.Pipe()
	if err != nil {
		panic(err)
	}
	os.Stdout = write
	done := make(chan string)
	go func() {
		text, _ := io.ReadAll(read)
		done <- string(text)
	}()
	defer func() {
		if e := recover(); e != nil {
			text := fmt.Sprint(e)
			r.Error = &text
		}
		os.Stdout = stdout
		write.Close()
		r.Output = <-done
	}()
	program()
	return
}

func main() {
	results := []result{${Array.from({ length: count }, (_, i) => `run(p${i}.Main)`).join(", ")}}
	json.NewEncoder(os.Stdout).Encode(results)
}
`;

function inModule<T>(programs: string[], use: (folder: string) => T): T {
  const folder = mkdtempSync(join(tmpdir(), "traceloom-go-"));
  try {
    writeFileSync(join(folder, "go.mod"), "module corpus\n\ngo 1.26\n");
    programs.forEach((code, i) => {
      const own = join(folder, `p${i}`);
      mkdirSync(own);
      writeFileSync(join(own, "main.go"), code.replace(/^package main\b/m, `package ${name}`));
      writeFileSync(join(own, "export.go"), `package ${name}\n\nfunc Main() { main() }\n`);
    });
    return use(folder);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

function go(folder: string, program: string, ...args: string[]) {
  const { status, stdout, stderr, error } = spawnSync(program, args, {
    cwd: folder,
    encoding: "utf8",
    maxBuffer: 50_000_000,
    env: { ...process.env, GOTOOLCHAIN: "local", GOFLAGS: "", GOPROXY: "off", GOWORK: "off" },
  });
  if (error) throw new Error(`These tests need Go 1.26 or later as "${command}": ${error.message}`);
  return { status, stdout, stderr };
}

// Go cannot import a package main. A name of the same length keeps padded text the same.
const name = "maim";
const named = (text: string) => text.replaceAll(`${name}.`, "main.").replaceAll("MAIM.", "MAIN.");

/** Runs trusted test programs with the installed Go. Fails when there is none. */
export function runInGo(programs: string[]): { output: string; error: string | null }[] {
  return inModule(programs, (folder) => {
    writeFileSync(join(folder, "main.go"), driver(programs.length));
    const binary = join(folder, process.platform === "win32" ? "corpus.exe" : "corpus");
    const built = go(folder, command, "build", "-o", binary, ".");
    if (built.status !== 0) throw new Error(`Go 1.26 or later does not accept the corpus:\n${built.stderr}`);
    const { status, stdout, stderr } = go(folder, binary);
    if (status !== 0) throw new Error(stderr);
    const results = JSON.parse(stdout) as { output: string; error: string | null }[];
    return results.map(({ output, error }) => ({ output: named(output), error: error && named(error) }));
  });
}

/** The first mistake that the Go compiler finds in each program, or null. */
export function mistakesInGo(programs: string[]): ({ line: number; message: string } | null)[] {
  return inModule(programs, (folder) => {
    const { stderr } = go(folder, command, "build", "./...");
    return programs.map((_, i) => {
      const found = new RegExp(`^p${i}[\\\\/]main\\.go:(\\d+):\\d+: (.*(?:\\n\\t.*)*)`, "m").exec(stderr.replaceAll("\r\n", "\n"));
      return found && { line: Number(found[1]), message: named(found[2]) };
    });
  });
}

/** The text that Go prints; the engine keeps lines apart and drops the end of the last one. */
export const printed = (output: string): string[] => (output.endsWith("\n") ? output.slice(0, -1) : output).split("\n");
