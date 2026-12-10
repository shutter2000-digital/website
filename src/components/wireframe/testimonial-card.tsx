import type { Testimonial } from "@/content/testimonials";
import styles from "./testimonial-card.module.css";

export function TestimonialCard({ name, quote, location, project }: Testimonial) {
  return (
    <figure className={styles.card}>
      {quote ? (
        <blockquote>“{quote}”</blockquote>
      ) : (
        <div className={styles.lines} aria-hidden="true"><span /><span /><span /></div>
      )}
      <figcaption>
        <strong>{name ?? "Testimonial pending"}</strong>
        {location && <span>{location}</span>}
        {project && <span>{project}</span>}
      </figcaption>
    </figure>
  );
}
