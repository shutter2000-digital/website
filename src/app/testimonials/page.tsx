import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import { TestimonialCard } from "@/components/wireframe/testimonial-card";
import layout from "@/components/wireframe/interior.module.css";
import { testimonialQuote, testimonials } from "@/content/testimonials";
import { pageMetadata, sitePaths } from "@/lib/seo";
import styles from "./testimonials.module.css";

const title = "Testimonials";
const description = "Customer feedback on roller doors, shutters, gates, and service.";
const headingImage = "/images/headings/gates.webp";

export const metadata = pageMetadata({
  path: sitePaths.testimonials,
  title,
  description: "Read customer testimonials about roller doors, shutters, gates, installation and after-sales service from Shutter 2000 Plus.",
  image: { src: headingImage },
});

export default function TestimonialsPage() {
  return (
    <div className={layout.page}>
      <PageMasthead path={sitePaths.testimonials} title={title} description={description} image={headingImage} />
      <section className={`${layout.panel} ${styles.reviews}`} aria-labelledby="customer-reviews">
        <div className={layout.container}>
          <h2 className={styles.title} id="customer-reviews">Customer reviews</h2>
          {testimonials.some(({ quote }) => !quote) && <p>Verified testimonials will appear here once approved.</p>}
          <ul className={styles.grid} role="list" aria-labelledby="customer-reviews">
            {testimonials.map((testimonial) => (
              <li key={testimonial.id}><TestimonialCard {...testimonial} /></li>
            ))}
          </ul>
        </div>
      </section>
      <QuotePrompt {...testimonialQuote} href="/contact" />
    </div>
  );
}
