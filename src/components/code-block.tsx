interface Props {
  code: string;
  /** The running line. */
  line?: number;
  /** A line the learner expected instead, with the words that say so. */
  guess?: { line: number; label: string };
}

export function CodeBlock({ code, line, guess }: Props) {
  return (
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
  );
}
