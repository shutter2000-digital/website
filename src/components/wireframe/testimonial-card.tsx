import type { Testimonial } from "@/content/testimonials";
import styles from "./testimonial-card.module.css";

export function TestimonialCard({ name, quote, location, project }: Testimonial) {
  return (
    <figure className={styles.card}>
      <blockquote>“{quote}”</blockquote>
      <figcaption>
        <strong>{name}</strong>
        {location && <span>{location}</span>}
        {project && <span>{project}</span>}
      </figcaption>
    </figure>
  );
}
