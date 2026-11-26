import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import { jsonLd, ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/schema";
import FAQAccordion from "@/components/FAQAccordion";
import PostBlock from "@/components/PostBlock";
import {
  formatPostDate,
  getPost,
  getSortedPosts,
  INSIGHT_POSTS,
  type InsightPost,
} from "@/lib/content/insights";

const TEXT_LINK = "text-oxblood font-semibold underline underline-offset-4 hover:no-underline";

/** Services this post relates to, plus the other posts, so no post is a dead end. */
function RelatedLinks({ post }: { post: InsightPost }) {
  const otherPosts = getSortedPosts().filter((other) => other.slug !== post.slug);
  return (
    <section className="pt-6 border-t border-ink/10 grid sm:grid-cols-2 gap-8 font-inter text-ink/75 leading-relaxed">
      {post.related && post.related.length > 0 && (
        <div>
          <h2 className="font-bm-serif text-xl text-ink mb-3">Related services</h2>
          <ul className="space-y-2">
            {post.related.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={TEXT_LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {otherPosts.length > 0 && (
        <div>
          <h2 className="font-bm-serif text-xl text-ink mb-3">More insights</h2>
          <ul className="space-y-2">
            {otherPosts.slice(0, 4).map((other) => (
              <li key={other.slug}>
                <Link href={`/insights/${other.slug}`} className={TEXT_LINK}>
                  {other.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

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
    title: { absolute: post.title },
    description: post.description,
    authors: [{ name: post.author }],
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/insights/${post.slug}`,
      images: ["/opengraph-image"],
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
        crumbs={[{ label: "Insights", href: "/insights" }]}
        eyebrow={`${formatPostDate(post.date)} · ${post.author}`}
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
          <RelatedLinks post={post} />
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
