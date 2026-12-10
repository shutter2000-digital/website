type SeoEnvironment = Partial<Record<"NODE_ENV" | "WEBSITE_INDEXABLE" | "WEBSITE_CANONICAL_ORIGIN", string>>;

const domainName = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
const productionOrigin = "https://www.shutter2000.com";

export function getIndexableOrigin(environment: SeoEnvironment = process.env): URL | undefined {
  const { NODE_ENV, WEBSITE_INDEXABLE, WEBSITE_CANONICAL_ORIGIN = productionOrigin } = environment;
  if (NODE_ENV !== "production" || WEBSITE_INDEXABLE !== "true") return;
  if (!/^https:\/\/[^/?#@\\\s]+\/?$/i.test(WEBSITE_CANONICAL_ORIGIN)) return;

  const url = URL.parse(WEBSITE_CANONICAL_ORIGIN);
  if (!url || url.port || !domainName.test(url.hostname) || /\.(?:localhost|local)$/.test(url.hostname)) return;
  return url;
}
