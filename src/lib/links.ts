const EXTERNAL_PROTOCOL = /^https?:\/\//i;
const PROTOCOL_RELATIVE = /^\/\//;
const BARE_DOMAIN =
  /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+(?::\d+)?(?:[/?#].*)?$/i;

export function toAbsoluteHref(href?: string) {
  if (typeof href !== "string") {
    return href;
  }

  const value = href.trim();

  if (!value || EXTERNAL_PROTOCOL.test(value)) {
    return value;
  }

  if (PROTOCOL_RELATIVE.test(value)) {
    return `https:${value}`;
  }

  if (BARE_DOMAIN.test(value)) {
    return `https://${value}`;
  }

  return value;
}

export function isExternalHref(href?: string) {
  const absoluteHref = toAbsoluteHref(href);

  return (
    typeof absoluteHref === "string" && EXTERNAL_PROTOCOL.test(absoluteHref)
  );
}
