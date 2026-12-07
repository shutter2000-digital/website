import type { Testimonial } from "@/content/testimonials";
import styles from "./testimonial-card.module.css";

export function TestimonialCard({ name, quote, location, project, variant = "grid" }:
  Testimonial & { variant?: "grid" | "carousel" }) {
  const carousel = variant === "carousel";

  return (
    <figure className={carousel ? `${styles.card} ${styles.carousel}` : styles.card}>
      {quote ? (
        <blockquote>{carousel ? `“${quote}”` : quote}</blockquote>
      ) : (
        <div className={styles.lines} aria-hidden="true"><span /><span /><span /></div>
      )}
      <figcaption>
        <strong>{name ?? "Testimonial pending"}</strong>
        {carousel && location && <span>{location}</span>}
        {carousel && project && <span>{project}</span>}
      </figcaption>
    </figure>
  );
}
