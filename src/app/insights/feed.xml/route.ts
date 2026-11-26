import { SITE_URL } from "@/lib/site";
import { getSortedPosts } from "@/lib/content/insights";

export const dynamic = "force-static";

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS feed of Insights posts, for feed readers and crawlers. */
export function GET() {
  const items = getSortedPosts()
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/insights/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/insights/${post.slug}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Bloom Matrix Insights</title>
    <link>${SITE_URL}/insights</link>
    <description>Guides from the Bloom Matrix team on custom software, mobile apps, SaaS and AI.</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/insights/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
