import Link from "next/link";
import styles from "./interior.module.css";

export function QuotePrompt({ title, description, label, href }: {
  title: string;
  description?: string;
  label: string;
  href?: string;
}) {
  return (
    <section className={`${styles.panel} ${styles.shaded}`} aria-labelledby="quote-title">
      <div className={`${styles.container} ${styles.quote}`}>
        <h2 id="quote-title">{title}</h2>
        {description && <p>{description}</p>}
        {href ? <Link className={styles.primaryButton} href={href}>{label}</Link>
          : <button className={styles.primaryButton} type="button" disabled>{label}</button>}
      </div>
    </section>
  );
}
