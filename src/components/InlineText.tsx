import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

const LINK_CLASS = "text-oxblood font-semibold underline underline-offset-4 hover:no-underline";
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Renders the two inline marks post text may use: **bold** and
 * [link text](url). Links to this site become client-side <Link>s; anything
 * else opens in a new tab.
 */
export default function InlineText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > cursor) nodes.push(text.slice(cursor, start));

    if (match[1] !== undefined) {
      nodes.push(<strong className="font-semibold text-ink">{match[1]}</strong>);
    } else {
      const href = match[3];
      const internal = href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) || "/" : null;
      nodes.push(
        internal ? (
          <Link href={internal} className={LINK_CLASS}>
            {match[2]}
          </Link>
        ) : (
          <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            {match[2]}
          </a>
        )
      );
    }
    cursor = start + match[0].length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));

  return (
    <>
      {nodes.map((node, index) => (
        <Fragment key={index}>{node}</Fragment>
      ))}
    </>
  );
}
