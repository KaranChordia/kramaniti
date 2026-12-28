'use client';

import { usePathname } from 'next/navigation';
import { isKoshHost } from "@/lib/kosh/href";
import { KramanitiAssistant } from './KramanitiAssistant';

const HIDDEN_ASSISTANT_ROUTES = ['/spasht', '/client-hub', '/hq', '/blocks', '/agent-simulation', '/experience', '/kosh'];

export function RouteAwareAssistant() {
  const pathname = usePathname();
  const shouldHide = HIDDEN_ASSISTANT_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));

  // Rewritten Kosh pages have clean browser paths after hydration.
  if (shouldHide || (typeof window !== "undefined" && isKoshHost(window.location.host))) return null;

  return <KramanitiAssistant />;
}
