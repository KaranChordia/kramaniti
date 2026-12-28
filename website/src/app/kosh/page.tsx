import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { koshLandingJsonLd } from "@/lib/kosh/jsonLd";
import { LibraryLanding } from "./LibraryLanding";

import { KOSH_URL, OG_BASE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Kramaniti Kosh",
  alternates: { canonical: `${KOSH_URL}/` },
  openGraph: { ...OG_BASE, url: `${KOSH_URL}/` },
  description:
    "Practical templates and guides for research, workflows and accountable AI, with examples and setup guidance.",
};

export default function LibraryPage() {
  return (
    <>
      <JsonLd data={koshLandingJsonLd()} />
      <LibraryLanding />
    </>
  );
}
