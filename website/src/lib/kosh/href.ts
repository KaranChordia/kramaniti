/** Path helpers that keep Kosh navigation on the current host. */

export function koshPathPrefix(pathname: string) {
  return pathname === "/kosh" || pathname.startsWith("/kosh/") ? "/kosh" : "";
}

export function koshRoutePath(pathname: string) {
  if (pathname === "/kosh" || pathname === "/kosh/") return "/";
  if (pathname.startsWith("/kosh/")) {
    const rest = pathname.slice("/kosh".length);
    return rest || "/";
  }
  return pathname || "/";
}

function splitPath(path: string) {
  const hashIndex = path.indexOf("#");
  const queryIndex = path.indexOf("?");
  const cut =
    hashIndex === -1
      ? queryIndex
      : queryIndex === -1
        ? hashIndex
        : Math.min(hashIndex, queryIndex);
  if (cut === -1) return { pathname: path, suffix: "" };
  return { pathname: path.slice(0, cut) || "/", suffix: path.slice(cut) };
}

export function normalizeKoshTarget(path: string) {
  const raw = path.startsWith("/") ? path : `/${path}`;
  const { pathname, suffix } = splitPath(raw);
  let clean = pathname.replace(/^\/kosh(?=\/|$)/, "") || "/";
  if (clean !== "/" && !clean.endsWith("/") && !/\.[a-z0-9]+$/i.test(clean)) {
    clean += "/";
  }
  return `${clean}${suffix}`;
}

export function koshAppHref(pathname: string, path = "/") {
  const prefix = koshPathPrefix(pathname);
  const target = normalizeKoshTarget(path);
  if (!prefix) return target === "/" ? "/" : target;
  if (target === "/") return "/kosh/";
  if (target.startsWith("/#") || target.startsWith("/?")) {
    return `/kosh/${target.slice(1)}`;
  }
  return `${prefix}${target}`;
}

export function isKoshHost(host: string) {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname === "kosh.kramaniti.com" || hostname === "kosh.localhost";
}

export function koshHrefForHost(host: string, path = "/") {
  return koshAppHref(isKoshHost(host) ? "/" : "/kosh/", path);
}

export function isLibraryRoute(pathname: string) {
  const route = koshRoutePath(pathname);
  if (route === "/" || route === "") return true;
  if (
    route.startsWith("/collections") ||
    route.startsWith("/create") ||
    route.startsWith("/assistant") ||
    route.startsWith("/workspace") ||
    route.startsWith("/account") ||
    route.startsWith("/standards") ||
    route.startsWith("/examples")
  ) {
    return false;
  }
  return /^\/[^/]+\/?$/.test(route);
}
