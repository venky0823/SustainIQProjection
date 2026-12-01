/**
 * Resolves relative public asset paths (e.g. /slides/...) against Vite's BASE_URL
 * so both root deployments (Vercel, localhost) and subpath deployments (GitHub Pages) load cleanly.
 */
export function resolveAssetUrl(url: string): string {
  if (!url) return url
  if (/^(https?:|data:|blob:)/i.test(url)) return url
  const base = import.meta.env.BASE_URL || '/'
  if (url.startsWith('/')) {
    const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base
    if (normalizedBase && url.startsWith(`${normalizedBase}/`)) {
      return url
    }
    return `${normalizedBase}${url}`
  }
  return `${base}${url}`
}
