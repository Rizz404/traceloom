import type * as t from "@babel/types";

export type ErrorKind = "syntax" | "unsupported" | "limit" | "runtime";

/** `code` and `detail` let the UI translate the error; `message` is the English fallback. */
export interface RunError {
  kind: ErrorKind;
  code: string;
  detail?: string;
  message: string;
  line?: number;
  column?: number;
}

/** Raised by the engine itself. The learner's try/catch can never intercept it. */
export class EngineError extends Error {
  constructor(
    readonly kind: ErrorKind,
    readonly code: string,
    message: string,
    readonly detail?: string,
    readonly line?: number,
    readonly column?: number,
  ) {
    super(message);
  }

  toRunError(): RunError {
    const { kind, code, detail, message, line, column } = this;
    return { kind, code, detail, message, line, column };
  }
}

export function unsupported(feature: string, node?: t.Node | null): never {
  throw new EngineError(
    "unsupported",
    "unsupported",
    `${feature} is not supported here`,
    feature,
    node?.loc?.start.line,
    node?.loc?.start.column,
  );
}

export function limit(code: string, message: string, node?: t.Node | null): never {
  throw new EngineError(
    "limit",
    code,
    message,
    undefined,
    node?.loc?.start.line,
    node?.loc?.start.column,
  );
}

export const isHostOverflow = (e: unknown): boolean =>
  e instanceof Error &&
  (e.name === "InternalError" || (e instanceof RangeError && /call stack/i.test(e.message)));
