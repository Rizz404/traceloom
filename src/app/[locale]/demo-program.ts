export const demoCode = `let total = 0;
for (let i = 1; i <= 4; i++) {
  if (i === 3) continue;
  total += i;
  console.log(total);
}
console.log("Total", total);`;

/** Each guess is the program the learner has in mind, so the engine can trace it too. */
export const demoGuesses = {
  stops: demoCode.replace("continue;", "break;"),
  skips: demoCode,
  ignored: demoCode.replace("continue;", ";"),
};

export type Guess = keyof typeof demoGuesses;
