export function isExternalHref(href?: string) {
  return typeof href === "string" && /^https?:\/\//i.test(href);
}
