import type { Metadata } from "next";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import { TestimonialCard } from "@/components/wireframe/testimonial-card";
import layout from "@/components/wireframe/interior.module.css";
import { testimonialQuote, testimonials } from "@/content/testimonials";
import styles from "./testimonials.module.css";

const title = "Testimonials";
const description = "Customer feedback on roller doors, shutters, gates, and service.";

export const metadata: Metadata = { title, description };

export default function TestimonialsPage() {
  return (
    <div className={layout.page}>
      <PageMasthead title={title} description={description} image="/images/headings/gates.webp" />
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
