import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import styles from "./quote-prompt.module.css";

export function QuotePrompt({ eyebrow, title, titleEmphasis, description, label, href }: {
  eyebrow?: string;
  title: string;
  titleEmphasis?: string;
  description?: string;
  label: string;
  href: string;
}) {
  return (
    <section className={styles.section} aria-labelledby="quote-title">
      <div className={styles.media}>
        <Image
          src="/images/home-quote-roller-door.webp"
          alt=""
          fill
          sizes="(max-width: 44rem) 44rem, 100vw"
        />
      </div>
      <div className={styles.copy}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h2 className={styles.title} id="quote-title">
          {title}{titleEmphasis && <> <em>{titleEmphasis}</em></>}
        </h2>
        {description && <p className={styles.description}>{description}</p>}
        <ButtonLink className={styles.action} variant="primary" href={href}>
          {label} <ArrowRight size={16} aria-hidden="true" focusable="false" />
        </ButtonLink>
      </div>
    </section>
  );
}
