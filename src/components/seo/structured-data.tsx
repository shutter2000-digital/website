import footer from "@/content/site-footer.json";
import { indexableOrigin } from "@/lib/seo";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function HomepageStructuredData() {
  if (!indexableOrigin) return null;

  const url = indexableOrigin.href;
  const organization = `${url}#organization`;
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": organization,
          name: footer.brand,
          legalName: footer.company,
          url,
          address: footer.address.join(", "),
          telephone: footer.officePhones[0],
          email: footer.email,
          sameAs: footer.socialLinks.map(({ href }) => href),
        },
        { "@type": "WebSite", "@id": `${url}#website`, name: footer.brand, url, publisher: { "@id": organization } },
      ],
    }} />
  );
}

export function BreadcrumbStructuredData({ items }: { items: readonly { label: string; href: string }[] }) {
  if (!indexableOrigin) return null;

  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map(({ label, href }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: label,
        item: new URL(href, indexableOrigin).href,
      })),
    }} />
  );
}
