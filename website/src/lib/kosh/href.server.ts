import { headers } from "next/headers";
import { koshHrefForHost } from "./href";

export async function serverKoshHref(path = "/") {
  const request = await headers();
  const host = request.get("x-kosh-host") ?? request.get("host") ?? "";
  return koshHrefForHost(host, path);
}
