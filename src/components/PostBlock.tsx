import InlineText from "@/components/InlineText";
import type { InsightBlock } from "@/lib/content/insights";

const BODY_TEXT = "font-inter text-ink/75 leading-relaxed";

/** One block of an Insights post body. */
export default function PostBlock({ block }: { block: InsightBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="font-bm-serif text-2xl md:text-3xl text-ink pt-4">{block.text}</h2>;
    case "h3":
      return <h3 className="font-bm-serif text-xl text-ink pt-2">{block.text}</h3>;
    case "ul":
    case "ol": {
      const List = block.type;
      const marker = block.type === "ul" ? "list-disc" : "list-decimal";
      return (
        <List className={`${marker} pl-6 space-y-2 ${BODY_TEXT}`}>
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        // Wide tables scroll sideways inside their own box on phones, so the
        // page itself never does.
        <div className="overflow-x-auto border border-ink/10" tabIndex={0} role="region" aria-label="Table">
          <table className="w-full min-w-[520px] text-left font-inter text-sm text-ink/75">
            <thead className="bg-ink/5 text-ink">
              <tr>
                {block.head.map((cell, index) =>
                  cell ? (
                    <th key={index} scope="col" className="px-4 py-3 font-semibold">
                      {cell}
                    </th>
                  ) : (
                    <td key={index} className="px-4 py-3" />
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-ink/10 align-top">
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th key={index} scope="row" className="px-4 py-3 font-semibold text-ink">
                        {cell}
                      </th>
                    ) : (
                      <td key={index} className="px-4 py-3 leading-relaxed">
                        {cell}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p className={BODY_TEXT}>
          <InlineText text={block.text} />
        </p>
      );
  }
}
