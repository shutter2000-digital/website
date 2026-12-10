import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaptionedGallery } from "@/components/wireframe/captioned-gallery";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import layout from "@/components/wireframe/interior.module.css";
import { findProduct, productPreviewNote } from "@/content/products";
import { products } from "@/content/site-navigation";
import { pageMetadata } from "@/lib/seo";
import styles from "./product.module.css";

type ProductPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  return pageMetadata({
    path: product.href,
    title: product.title,
    description: product.summary,
    image: product.options[0].photos[0].image,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  return (
    <div className={layout.page}>
      <PageMasthead
        path={product.href}
        title={product.title}
        description={product.summary}
        parent={{ label: "Products", href: "/#products" }}
        image={product.headingImage ?? `/images/headings/${product.id}.webp`}
      />
      <section className={layout.panel} aria-labelledby="product-options-title">
        <div className={layout.container}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 id="product-options-title" className={styles.sectionTitle}>
                {product.options.length > 1 ? "Available options" : "Product details"}
              </h2>
              <p className={styles.note}>{productPreviewNote}</p>
            </div>
            {product.options.length > 1 && (
              <nav className={styles.optionNav} aria-label="Product options">
                {product.options.map(({ title }, index) => (
                  <a key={title} href={`#option-${index}`}>{title}</a>
                ))}
              </nav>
            )}
          </div>
          {product.options.map(({ title, description, points, photos }, index) => (
            <article key={title} id={`option-${index}`} className={styles.option}>
              <div className={styles.copy}>
                <h3 className={styles.heading}>{title}</h3>
                <div className={layout.rule} />
                <p>{description}</p>
                {points && <ul className={styles.points} role="list">
                  {points.map((point) => <li key={point}>{point}</li>)}
                </ul>}
              </div>
              <div className={styles.media}>
                <CaptionedGallery title={`${title} photos`} photos={photos} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <QuotePrompt {...product.quote} href="/contact" />
    </div>
  );
}
