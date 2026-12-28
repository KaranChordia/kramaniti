import type { Viewport } from "next";
import { headers } from "next/headers";
import { KoshWorld } from "@/components/kosh/world/KoshWorld";
// Kosh reading and editing support user zoom independently of the public site's viewport.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};
export default async function KoshLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const request = await headers();
  const host = request.get("x-kosh-host") ?? request.get("host") ?? "";
  return <KoshWorld host={host}>{children}</KoshWorld>;
}
