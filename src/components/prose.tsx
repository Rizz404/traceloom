/** Text where backticks mark inline code. */
export function Inline({ text }: { text: string }) {
  return text.split("`").map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

/** Paragraphs separated by a blank line. */
export function Prose({ text }: { text: string }) {
  return text.split("\n\n").map((paragraph, i) => (
    <p className="prose" key={i}>
      <Inline text={paragraph} />
    </p>
  ));
}
