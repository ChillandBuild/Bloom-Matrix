import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
import CTABand from "@/components/CTABand";
import BrandHeadline from "@/components/brand/BrandHeadline";
import { jsonLd, serviceSchema } from "@/lib/schema";
import { COUNTRY_PAGES } from "@/lib/site";
import { getServicePage, SERVICE_PAGES, SERVICE_PROCESS } from "@/lib/content/servicePages";

// Only the services listed in the content file exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};

  return {
    title: { absolute: page.title },
    description: page.metaDescription,
    alternates: { canonical: `/services/${page.slug}` },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: `/services/${page.slug}`,
      images: ["/opengraph-image"],
    },
  };
}

const EYEBROW = "font-inter text-xs uppercase tracking-[0.14em] text-oxblood font-bold";
const TEXT_LINK = "text-oxblood font-semibold underline underline-offset-4 hover:no-underline";

function NumberedRows({ rows }: { rows: { title: string; body: string }[] }) {
  return (
    <ul>
      {rows.map((row, index) => (
        <li key={row.title}>
          <Reveal delay={Math.min(index * 0.05, 0.2)}>
            <div className="grid grid-cols-[auto_1fr] gap-6 md:gap-8 items-start border-t border-ink/10 py-6">
              <span className="font-inter text-xs font-bold tracking-[0.14em] text-oxblood pt-1.5">
                {`0${index + 1}`}
              </span>
              <p className="font-inter text-ink/65 leading-relaxed max-w-3xl">
                <strong className="font-bm-serif font-normal text-xl text-ink">{row.title}:</strong>{" "}
                {row.body}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export default async function ServiceLandingPage({ params }: Params) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const path = `/services/${page.slug}`;
  const related = page.related
    .map((relatedSlug) => getServicePage(relatedSlug))
    .filter((item) => item !== undefined);

  return (
    <main>
      <BreadcrumbJsonLd
        trail={[
          { name: "Services", path: "/services" },
          { name: page.name, path },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          serviceSchema({
            name: page.name,
            description: page.metaDescription,
            path,
            serviceType: page.serviceType,
          })
        )}
      />

      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        eyebrow={page.eyebrow}
        titleSegments={[{ text: page.h1 }]}
        description={page.intro}
        flowerRotation={18}
      />

      {/* Answer-first: the question people actually type, answered in one
          short paragraph, before anything else on the page. */}
      <section className="bg-cream pt-20 pb-4">
        <div className="max-w-3xl mx-auto px-container-margin">
          <Reveal>
            <div className="border-l-2 border-oxblood pl-6">
              <h2 className="font-bm-serif text-2xl md:text-3xl text-ink mb-3">
                {page.definitionQuestion}
              </h2>
              <p className="font-inter text-lg text-ink/75 leading-relaxed">{page.definition}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="max-w-5xl mx-auto px-container-margin">
          <Reveal className="mb-10">
            <p className={`${EYEBROW} mb-3`}>{page.name}</p>
            <BrandHeadline
              as="h2"
              segments={[{ text: page.buildHeading }]}
              className="text-3xl md:text-4xl text-ink"
            />
          </Reveal>
          <NumberedRows rows={page.build} />
        </div>
      </section>

      <section className="bg-cream py-20 border-t border-ink/10">
        <div className="max-w-5xl mx-auto px-container-margin grid md:grid-cols-2 gap-12">
          <Reveal>
            <p className={`${EYEBROW} mb-3`}>Is it right for you?</p>
            <BrandHeadline
              as="h2"
              segments={[{ text: page.fitHeading }]}
              className="text-3xl text-ink mb-6"
            />
            <ul className="list-disc pl-5 space-y-3 font-inter text-ink/70 leading-relaxed">
              {page.fit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className={`${EYEBROW} mb-3`}>Cost and timeline</p>
            <BrandHeadline
              as="h2"
              segments={[{ text: "What it costs and how long it takes" }]}
              className="text-3xl text-ink mb-6"
            />
            <p className="font-inter text-ink/70 leading-relaxed mb-6">{page.cost}</p>
            <div className="border border-ink/10 p-6">
              <h3 className="font-bm-serif text-xl text-ink mb-2">Why Bloom Matrix</h3>
              <p className="font-inter text-sm text-ink/70 leading-relaxed">{page.proof}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 border-t border-ink/10">
        <div className="max-w-5xl mx-auto px-container-margin">
          <Reveal className="mb-10">
            <p className={`${EYEBROW} mb-3`}>How we work</p>
            <BrandHeadline
              as="h2"
              segments={[
                { text: "One partner for " },
                { text: "the whole lifecycle", emphasis: true },
              ]}
              className="text-3xl md:text-4xl text-ink"
            />
          </Reveal>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-ink/10">
            {SERVICE_PROCESS.map((step, index) => (
              <li key={step.title} className="bg-cream p-6">
                <span className="font-inter text-xs font-bold tracking-[0.14em] text-oxblood block mb-3">
                  {`0${index + 1}`}
                </span>
                <h3 className="font-bm-serif text-xl text-ink mb-2">{step.title}</h3>
                <p className="font-inter text-sm text-ink/65 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream py-20 border-t border-ink/10">
        <div className="max-w-3xl mx-auto px-container-margin">
          <Reveal className="mb-10 text-center">
            <p className={`${EYEBROW} mb-3`}>FAQ</p>
            <BrandHeadline
              as="h2"
              segments={[{ text: `Questions about ${page.name.toLowerCase()}` }]}
              className="text-3xl md:text-4xl text-ink"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FAQAccordion items={page.faqs} />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 border-t border-ink/10">
        <div className="max-w-5xl mx-auto px-container-margin grid md:grid-cols-2 gap-10 font-inter text-ink/70 leading-relaxed">
          <div>
            <h2 className="font-bm-serif text-2xl text-ink mb-3">Related services</h2>
            <ul className="space-y-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`} className={TEXT_LINK}>
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className={TEXT_LINK}>
                  All services
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-bm-serif text-2xl text-ink mb-3">Where we work</h2>
            <p className="mb-3">
              We are based in Coimbatore, India, and work remotely with businesses in other
              countries during their business hours.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {COUNTRY_PAGES.map((country) => (
                <li key={country.href}>
                  <Link href={country.href} className={TEXT_LINK}>
                    {page.name} for {country.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTABand />
    </main>
  );
}
