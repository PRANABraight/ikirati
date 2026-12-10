/** Whole minutes to read `text` at ~200 words per minute, never less than 1. */
export const readingMinutes = (text: string) =>
  Math.max(1, Math.round(text.trim().split(/\s+/).filter(Boolean).length / 200));
