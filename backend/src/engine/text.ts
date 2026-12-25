export function normalize(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}%]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function answersMatch(given: string, expected: string, accepted: string[] = []): boolean {
  const normalizedGiven = normalize(given);
  const candidates = [expected, ...accepted].map(normalize);
  return candidates.includes(normalizedGiven);
}

export function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

export function nowIso(): string {
  return new Date().toISOString();
}
