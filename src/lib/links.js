/** Adds https:// when the user pastes a link without it (and upgrades http:// to https://). */
export function normalizeUrl(value) {
  const v = String(value ?? "").trim();
  if (!v) return "";
  if (/^https:\/\//i.test(v)) return v;
  if (/^http:\/\//i.test(v)) return v.replace(/^http:\/\//i, "https://");
  return `https://${v}`;
}

function parseHttps(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

/** Accepts maps.google.com, google.<tld>/maps, maps.app.goo.gl and goo.gl/maps links. */
export function isGoogleMapsUrl(value) {
  const url = parseHttps(value);
  if (!url) return false;
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (host === "maps.app.goo.gl") return true;
  if (host === "goo.gl") return url.pathname.startsWith("/maps");
  if (/^(maps\.)?google\.[a-z.]{2,}$/.test(host)) return host.startsWith("maps.") || url.pathname.startsWith("/maps");
  return false;
}

export function isInstagramUrl(value) {
  const url = parseHttps(value);
  if (!url) return false;
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  return host === "instagram.com" || host === "instagr.am";
}
