import type { Metadata } from "next";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import { TestimonialCard } from "@/components/wireframe/testimonial-card";
import layout from "@/components/wireframe/interior.module.css";
import { testimonials } from "@/content/testimonials";
import styles from "./testimonials.module.css";

const title = "Testimonials";
const description = "Customer feedback on roller doors, shutters, gates, and service.";

export const metadata: Metadata = { title, description };

export default function TestimonialsPage() {
  return (
    <div className={layout.page}>
      <PageMasthead title={title} description={description} />
      <section className={layout.panel} aria-labelledby="customer-reviews">
        <div className={layout.container}>
          <div className={styles.summary}>
            <div>
              <h2 id="customer-reviews" className={styles.heading}>Customer reviews</h2>
              <div className={layout.rule} />
            </div>
            {testimonials.some(({ quote }) => !quote) && <p>Verified testimonials will appear here once approved.</p>}
          </div>
          <ul className={styles.grid} role="list" aria-labelledby="customer-reviews">
            {testimonials.map((testimonial) => (
              <li key={testimonial.id}><TestimonialCard {...testimonial} /></li>
            ))}
          </ul>
        </div>
      </section>
      <QuotePrompt
        title="Planning your own project?"
        description="Tell us what you need for your roller door, shutter, or gate project."
        label="Get a quote"
        href="/contact"
      />
    </div>
  );
}
