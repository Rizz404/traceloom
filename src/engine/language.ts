/** Languages with an engine. Adding one here makes TypeScript list every place that needs it. */
export const languages = ["typescript", "python", "java", "go"] as const;

export type Language = (typeof languages)[number];
