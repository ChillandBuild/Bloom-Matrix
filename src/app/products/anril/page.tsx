import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import AnrilLiveSimulation from "@/components/AnrilLiveSimulation";
import FAQAccordion from "@/components/FAQAccordion";
import CTABand from "@/components/CTABand";
import VisitAnrilButton from "@/components/VisitAnrilButton";
import { anrilSoftwareSchema, jsonLd } from "@/lib/schema";
import BrandHeadline from "@/components/brand/BrandHeadline";
import { ANRIL } from "@/lib/content/products";
import { ANRIL_FAQS } from "@/lib/content/faqs";

export const metadata: Metadata = {
  title: "Anril — AI Revenue Acceleration Platform",
  description:
    "Anril is Bloom Matrix's AI-powered revenue acceleration platform — conversational AI, AI telecalling, CRM, lead management, and workflow automation in one multi-tenant SaaS system.",
  alternates: { canonical: "/products/anril" },
};

export default function AnrilPage() {
  return (
    <main>
      <BreadcrumbJsonLd trail={[
          { name: "Products", path: "/products" },
          { name: "Anril", path: "/products/anril" },
        ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(anrilSoftwareSchema(ANRIL.description))} />
      <PageHero
        eyebrow="Flagship Product"
        titleSegments={[{ text: ANRIL.name }]}
        description={ANRIL.tagline}
      />

      <section className="bg-cream py-24">
        <div className="max-w-5xl mx-auto px-container-margin grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <BrandHeadline
              as="h2"
              segments={[
                { text: "Turn every enquiry into " },
                { text: "revenue activity", emphasis: true },
                { text: "." },
              ]}
              className="text-3xl text-ink mb-4"
            />
            <p className="font-inter text-ink/65 leading-relaxed mb-8">{ANRIL.description}</p>
            <ul className="space-y-3">
              {ANRIL.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-oxblood shrink-0" aria-hidden />
                  <span className="font-inter text-ink">{feature}</span>
                </li>
              ))}
            </ul>
            <VisitAnrilButton variant="solid" className="mt-8" />
          </Reveal>
          <Reveal delay={0.15}>
            <AnrilLiveSimulation />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-24 border-t border-ink/10">
        <div className="max-w-3xl mx-auto px-container-margin">
          <Reveal className="mb-12 text-center">
            <p className="font-inter text-xs uppercase tracking-[0.14em] text-oxblood font-bold mb-3">
              FAQ
            </p>
            <BrandHeadline
              as="h2"
              segments={[{ text: "Questions about " }, { text: "Anril", emphasis: true }, { text: "." }]}
              className="text-4xl text-ink"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FAQAccordion items={ANRIL_FAQS} />
          </Reveal>
        </div>
      </section>

      <CTABand
        titleSegments={[
          { text: "See " },
          { text: "Anril", emphasis: true },
          { text: " in action." },
        ]}
        description="Send us an enquiry or message us on WhatsApp, and we'll walk through how Anril fits into your existing lead and revenue workflows."
        secondaryCta={{ href: "https://www.anrilaitech.com/login", label: "Open Anril", isExternalApp: true }}
      />
    </main>
  );
}
