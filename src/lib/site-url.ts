/**
 * Returns the canonical site URL from NEXT_PUBLIC_SITE_URL.
 * Falls back to localhost during local development/build when unset.
 */
export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (url) {
    return url.replace(/\/$/, "");
  }
  return "http://localhost:3000";
}
