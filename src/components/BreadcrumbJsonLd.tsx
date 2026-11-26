import { breadcrumbSchema, jsonLd, type Crumb } from "@/lib/schema";

/** BreadcrumbList JSON-LD for an inner page. `trail` is the path after Home. */
export default function BreadcrumbJsonLd({ trail }: { trail: Crumb[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))}
    />
  );
}
