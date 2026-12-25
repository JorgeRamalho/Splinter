/** Pasta onde o index.html do build está (ex.: /site no Live Server). */
export function routerBasename(): string | undefined {
  if (import.meta.env.DEV) return undefined;
  const path = window.location.pathname;
  const marker = "/index.html";
  const at = path.lastIndexOf(marker);
  if (at > 0) return path.slice(0, at);
  if (path.endsWith("/") && path.length > 1) return path.slice(0, -1);
  return undefined;
}