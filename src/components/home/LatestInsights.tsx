import Link from "next/link";
import Reveal from "@/components/Reveal";
import BrandHeadline from "@/components/brand/BrandHeadline";
import { getSortedPosts } from "@/lib/content/insights";

/** Three most recent guides, so the homepage links into the Insights section. */
export default function LatestInsights() {
  const posts = getSortedPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="bg-cream py-24 border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-container-margin">
        <Reveal className="max-w-2xl mb-12">
          <p className="font-inter text-xs uppercase tracking-[0.14em] text-oxblood font-bold mb-3">
            Insights
          </p>
          <BrandHeadline
            as="h2"
            segments={[{ text: "Plain guides to " }, { text: "building software", emphasis: true }, { text: "." }]}
            className="text-4xl md:text-5xl text-ink"
          />
        </Reveal>
        <ul className="grid md:grid-cols-3 gap-px bg-ink/10">
          {posts.map((post) => (
            <li key={post.slug} className="bg-cream">
              <Link href={`/insights/${post.slug}`} className="block p-8 h-full group">
                <h3 className="font-bm-serif text-xl text-ink mb-3 group-hover:text-oxblood transition-colors">
                  {post.title}
                </h3>
                <p className="font-inter text-sm text-ink/65 leading-relaxed">{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Reveal className="mt-10">
          <Link
            href="/insights"
            className="font-inter font-semibold text-ink border-b-2 border-platinum pb-0.5 hover:border-oxblood transition-colors"
          >
            Read all insights →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
