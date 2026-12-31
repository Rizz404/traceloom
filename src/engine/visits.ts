import { type Language, run } from ".";
import { type VisitView, viewTrace } from "./view";

export { type VisitView, viewTrace, writeValue } from "./view";

/** Everything a page needs to step through a short program, line by line. */
export const visitsOf = (code: string, language?: Language): VisitView[] => viewTrace(run(code, { language }));
