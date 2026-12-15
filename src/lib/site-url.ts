/** Use the configured canonical domain; never invent a production hostname. */
export function getSiteUrl(): URL | undefined {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];

  for (const candidate of candidates) {
    if (!candidate?.trim()) continue;

    try {
      const value = candidate.trim();
      const url = new URL(value.includes("://") ? value : `https://${value}`);

      if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
        continue;
      }

      return new URL(url.origin);
    } catch {
      // Try the next deployment URL when a setting is malformed.
    }
  }

  return process.env.NODE_ENV === "production"
    ? undefined
    : new URL("http://localhost:3000");
}
