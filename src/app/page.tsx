import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import PositioningStrip from "@/components/home/PositioningStrip";
import ValuePropsSticky from "@/components/home/ValuePropsSticky";
import ServiceAreasGrid from "@/components/home/ServiceAreasGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import GlobalDelivery from "@/components/home/GlobalDelivery";
import HowWeWork from "@/components/home/HowWeWork";
import LatestInsights from "@/components/home/LatestInsights";
import FAQSection from "@/components/home/FAQSection";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: { absolute: "Bloom Matrix | Software & App Development Company in Coimbatore" },
  description:
    "Bloom Matrix is an AI-first software and app development company in Coimbatore, India. We design, build and run custom software, mobile apps, SaaS platforms and AI assistants.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <PositioningStrip />
      <ValuePropsSticky />
      <ServiceAreasGrid />
      <FeaturedProducts />
      <GlobalDelivery />
      <HowWeWork />
      <LatestInsights />
      <FAQSection />
      <CTABand />
    </main>
  );
}
