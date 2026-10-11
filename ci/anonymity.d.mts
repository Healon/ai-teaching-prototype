export const NO_STRINGS_MESSAGE: string;
export function loadForbiddenStrings(env?: Record<string, string | undefined>, dir?: string): string[];
export function findForbidden(text: string, strings: string[]): number[];
