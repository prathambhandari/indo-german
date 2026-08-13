export function navTransitionTypes(from: string, href: string): string[] {
  const to = href.split("?")[0].split("#")[0];
  if (!to.startsWith("/") || to === from) return [];

  const fromParts = from.split("/").filter(Boolean);
  const toParts = to.split("/").filter(Boolean);

  if (to === "/") return ["nav-back"];
  if (from === "/") return ["nav-forward"];
  if (to.startsWith(`${from}/`) || toParts.length > fromParts.length) return ["nav-forward"];
  if (from.startsWith(`${to}/`) || toParts.length < fromParts.length) return ["nav-back"];
  return ["nav-forward"];
}
