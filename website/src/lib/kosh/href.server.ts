import { headers } from "next/headers";
import { koshHrefForHost } from "./href";

export async function serverKoshHref(path = "/") {
  const host = (await headers()).get("host") ?? "";
  return koshHrefForHost(host, path);
}
