import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import { jsonLd, ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/schema";
import FAQAccordion from "@/components/FAQAccordion";
import PostBlock from "@/components/PostBlock";
import { formatPostDate, getPost, INSIGHT_POSTS } from "@/lib/content/insights";

// Only posts listed in the content file exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return INSIGHT_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author }],
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/insights/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
    },
  };
}

export default async function InsightPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Organization", name: post.author, url: SITE_URL, "@id": ORG_ID },
    publisher: {
      "@type": "Organization",
      name: "Bloom Matrix",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo-bloom-mark-silver-ink-tile.png`,
      },
    },
    image: `${SITE_URL}/opengraph-image`,
    mainEntityOfPage: `${SITE_URL}/insights/${post.slug}`,
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en",
  };

  return (
    <main>
      <BreadcrumbJsonLd trail={[
          { name: "Insights", path: "/insights" },
          { name: post.title, path: `/insights/${post.slug}` },
        ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleSchema)} />
      <PageHero
        eyebrow={`Insights · ${formatPostDate(post.date)} · ${post.author}`}
        titleSegments={[{ text: post.title }]}
        description={post.description}
        flowerRotation={8}
      />

      <article className="bg-cream py-20">
        <div className="max-w-3xl mx-auto px-container-margin space-y-6">
          {post.body.map((block, index) => (
            <PostBlock key={index} block={block} />
          ))}
          {post.faqs && post.faqs.length > 0 && (
            <section className="pt-4">
              <h2 className="font-bm-serif text-2xl md:text-3xl text-ink mb-6">FAQ</h2>
              <FAQAccordion items={post.faqs} />
            </section>
          )}
          <p className="font-inter text-sm pt-6 border-t border-ink/10">
            <Link href="/insights" className="text-oxblood font-semibold hover:underline">
              ← All insights
            </Link>
          </p>
        </div>
      </article>

      <CTABand />
    </main>
  );
}
