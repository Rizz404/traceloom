/** A tick or a cross in a block. The words next to it say the same. */
export function Mark({ correct }: { correct: boolean }) {
  return (
    <svg className={correct ? "mark" : "mark wrong"} viewBox="0 0 24 24" aria-hidden="true">
      <path d={correct ? "m4 12.5 5.5 5.5L20 6.5" : "M5 5l14 14M19 5 5 19"} />
    </svg>
  );
}

/** One block per question, filled when it is correct. */
export function ScoreBlocks({ results }: { results: boolean[] }) {
  return (
    <div className="score-blocks" aria-hidden="true">
      {results.map((correct, i) => (correct ? <Mark key={i} correct /> : <span key={i} />))}
    </div>
  );
}

/** Fills the first blocks, for places that know the score but not which questions were correct. */
export const filled = (score: number, total = 3) => Array.from({ length: total }, (_, i) => i < score);
