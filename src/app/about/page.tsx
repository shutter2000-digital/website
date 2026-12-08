import type { Metadata } from "next";
import { CompanyStatistics } from "@/components/wireframe/company-statistics";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import layout from "@/components/wireframe/interior.module.css";
import { aboutCompany, companyQuote } from "@/content/company-content";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "About Us", description: aboutCompany.summary };

export default function AboutPage() {
  return (
    <div className={layout.page}>
      <PageMasthead title="About Us" description={aboutCompany.summary} image="/images/headings/about-workshop.webp" focus="52%" />
      <section className={layout.panel} aria-labelledby="about-intro">
        <div className={`${layout.container} ${styles.introduction}`}>
          <div>
            <h2 id="about-intro">Who We Are</h2>
            <div className={`${layout.rule} ${styles.introRule}`} />
          </div>
          <div className={styles.copy}>
            {aboutCompany.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <figure className={styles.notice}>
              <figcaption>Company-name notice from the archived website</figcaption>
              <blockquote lang="si">{aboutCompany.archivedNameNotice}</blockquote>
            </figure>
          </div>
        </div>
      </section>
      <CompanyStatistics />
      <div className={`${layout.container} ${styles.details}`}>
        {aboutCompany.sections.map(({ title, text }) => (
          <section key={title}>
            <h2>{title}</h2>
            <div className={layout.rule} />
            <p>{text}</p>
          </section>
        ))}
      </div>
      <QuotePrompt {...companyQuote} href="/contact" />
    </div>
  );
}
