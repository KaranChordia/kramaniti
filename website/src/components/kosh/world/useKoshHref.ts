"use client";

import { createContext, useContext } from "react";
import { koshHrefForHost } from "@/lib/kosh/href";

export const KoshHostContext = createContext("localhost");

export function useKoshHref() {
  const host = useContext(KoshHostContext);
  return (path = "/") => koshHrefForHost(host, path);
}
