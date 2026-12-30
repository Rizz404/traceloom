export function CodeBlock({ code, line }: { code: string; line?: number }) {
  return (
    <ol className="code">
      {code.split("\n").map((text, i) => (
        <li key={i} aria-current={i + 1 === line ? "step" : undefined}>
          <code>{text}</code>
        </li>
      ))}
    </ol>
  );
}
