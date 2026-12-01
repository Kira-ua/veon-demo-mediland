// Paths that respect Astro `base` (the demo may be published under a sub-path).
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Public file path with the site base, e.g. asset("/img/x.webp"). */
export function asset(path: string): string {
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Absolute URL when `site` is configured (Open Graph needs it), otherwise the base path. */
export function absolute(site: URL | undefined, path: string): string {
  return site ? new URL(asset(path), site).href : asset(path);
}
