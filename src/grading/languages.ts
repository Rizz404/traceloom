import { type Language, run, type RunError, type Trace } from "@/engine";

type Value = NonNullable<Trace["result"]>;

/** The parts of grading that are written in the language of the question. */
interface LanguageGrading {
  /** Runs `call`, which contains `n`, after the program. */
  call: (code: string, call: string, n: number) => Trace;
  /** The value of an expression after the program. */
  evaluate: (code: string, expression: string) => { value?: Value; error?: RunError };
  /** What stays of a trace answer: quotes and spacing are not what a trace table tests. */
  loose: (text: string) => string;
}

/**
 * Two views of a value: JSON shows full depth, console.log keeps apart what JSON
 * merges, such as undefined and null or a Map and an object.
 */
const show = (source: string) => `{ const $value = (${source}); console.log($value); console.log(JSON.stringify([$value])); }`;

const unquoted = (text: string) => text.replace(/["'`\s]/g, "");

/** Sorts the elements of sets without a set or dict inside: their order carries no meaning in Python. */
const sortSets = (text: string) =>
  text.replace(/\{([^{}:]*)\}/g, (_, items: string) => `{${items.split(/,(?![^()]*\))/).sort().join()}}`);

/** A deque may also be answered as the list it looks like. */
const plainDeques = (text: string) =>
  text.includes("deque([") ? text.replaceAll("deque([", "[").replaceAll("])", "]") : text;

/** Sorts the entries of Java maps such as {b=2, a=1}, whose order is not what a trace table tests. */
const sortPairs = (text: string) =>
  text.replace(/\{([^{}]*=[^{}]*)\}/g, (_, items: string) => `{${items.split(/,(?![^[]*\])/).sort().join()}}`);

/** Spaces keep the items of Go apart, so one stays between them. Commas do as well. */
const goText = (text: string) =>
  text
    .replace(/""|``/g, "\0")
    .replace(/["'`]/g, "")
    .replace(/[\s,]+/g, " ")
    .replace(/ ?([[\]{}:]) ?/g, "$1")
    .replace(/&(?=[[{])/g, "")
    .replaceAll("<nil>", "nil")
    .trim();

export const gradingOf: Record<Language, LanguageGrading> = {
  typescript: {
    call: (code, call, n) => run(`${code}\n{ const n = ${n}; ${call}; }`),
    evaluate(code, expression) {
      const { output, error } = run(`${code}\n${show(expression)}`, { trace: false });
      if (error) return { error };
      const views = output.slice(-2);
      return { value: { text: views[0], key: views.join("\n") } };
    },
    loose: unquoted,
  },
  python: {
    call: (code, call, n) => run(code, { language: "python", trace: false, result: `(lambda n: ${call})(${n})` }),
    evaluate(code, expression) {
      const { result, error } = run(code, { language: "python", trace: false, result: expression });
      return { value: result, error };
    },
    loose: (text) => sortSets(plainDeques(unquoted(text))),
  },
  java: {
    call: (code, call, n) => run(code, { language: "java", trace: false, result: `{ int n = ${n}; ${call}; }` }),
    evaluate(code, expression) {
      const { result, error } = run(code, { language: "java", trace: false, result: expression });
      return { value: result, error };
    },
    // An array may also be answered the way it is written in code, as {1, 2}.
    loose: (text) => sortPairs(unquoted(text)).replaceAll("{", "[").replaceAll("}", "]"),
  },
  go: {
    call: (code, call, n) => run(code, { language: "go", trace: false, result: `func(n int) { ${call} }(${n})` }),
    evaluate(code, expression) {
      const { result, error, unstable } = run(code, { language: "go", trace: false, result: expression });
      if (unstable) return { error: { kind: "runtime", code: "unstable", message: "The result depends on something that Go leaves open, such as the order of a map" } };
      return { value: result, error };
    },
    loose: goText,
  },
};
