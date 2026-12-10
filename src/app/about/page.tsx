import { SectionHeading } from "@/components/ui/section-heading";
import { CompanyStatistics } from "@/components/wireframe/company-statistics";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import layout from "@/components/wireframe/interior.module.css";
import { aboutCompany, companyQuote } from "@/content/company-content";
import { pageMetadata, sitePaths } from "@/lib/seo";
import styles from "./about.module.css";

const headingImage = "/images/headings/about-workshop.webp";

export const metadata = pageMetadata({
  path: sitePaths.about,
  title: "About Us",
  description: "Learn about Shutter 2000 Plus, a Sri Lankan manufacturer of roller doors and shutters for homes, businesses and industrial sites.",
  image: { src: headingImage },
});

export default function AboutPage() {
  return (
    <div className={layout.page}>
      <PageMasthead path={sitePaths.about} title="About Us" description={aboutCompany.summary} image={headingImage} focus="52%" />
      <section className={layout.panel} aria-labelledby="about-intro">
        <div className={layout.container}>
          <SectionHeading id="about-intro" title="Who We Are" />
          <p className={styles.copy}>
            {aboutCompany.introductionLines.map((line) => <span key={line}>{line} </span>)}
          </p>
          <blockquote className={styles.notice} lang="si">
            <p>{aboutCompany.archivedNameNotice}</p>
          </blockquote>
        </div>
      </section>
      <CompanyStatistics />
      <div className={`${layout.container} ${styles.details}`}>
        {aboutCompany.sections.map(({ title, text }) => (
          <section key={title}>
            <SectionHeading title={title} />
            <p>{text}</p>
          </section>
        ))}
      </div>
      <QuotePrompt {...companyQuote} href="/contact" />
    </div>
  );
}
