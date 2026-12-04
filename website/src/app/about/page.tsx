import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { AboutExperience } from "./AboutExperience";

export const metadata: Metadata = {
  title: "About Kramaniti | Clearer work. Clearer communication.",
  description: "Meet the thinking and people behind Kramaniti: a founder-led practice connecting strategy, practical AI systems and cinematic content.",
  alternates: { canonical: absoluteUrl("/about/") },
  openGraph: {
    title: "About Kramaniti",
    description: "Better businesses begin with clearer work.",
    url: absoluteUrl("/about/"),
    type: "website",
    images: [{ url: absoluteUrl(DEFAULT_OG_IMAGE), width: 512, height: 512, alt: "Kramaniti" }],
  },
};

export default function AboutPage() {
  return <><Navbar /><AboutExperience /><Footer /></>;
}
