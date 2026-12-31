import type { CSSProperties } from "react";

interface Props {
  code: string;
  /** The running line. */
  line?: number;
  /** The line the learner expected, with the words that say so. No line when their program has ended. */
  guess?: { line?: number; label: string };
}

const at = (line: number) => ({ "--at": line - 1 }) as CSSProperties;

export function CodeBlock({ code, line, guess }: Props) {
  return (
    <div className={guess ? "listing compared" : line ? "listing marked" : "listing"}>
      <ol className="code">
        {code.split("\n").map((text, i) => {
          const guessed = guess?.line === i + 1 && guess.line !== line;
          return (
            <li key={i} aria-current={i + 1 === line ? "step" : undefined} className={guessed ? "guess" : undefined}>
              <code>{text}</code>
              {guessed && <span>{guess.label}</span>}
            </li>
          );
        })}
      </ol>
      {line && <span className="marker" style={at(line)} aria-hidden="true" />}
      {guess?.line && <span className="marker mine" style={at(guess.line)} aria-hidden="true" />}
    </div>
  );
}
