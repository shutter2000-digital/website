import { Button, ButtonLink } from "@/components/ui/button";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaptionedGallery } from "@/components/wireframe/captioned-gallery";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import layout from "@/components/wireframe/interior.module.css";
import { findService } from "@/content/services";
import { services } from "@/content/site-navigation";
import styles from "./service.module.css";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = findService((await params).slug);
  return service ? { title: service.title, description: service.description } : {};
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const { title, summary, heading, description, action, photos, topics, enquiry } = service;
  const samples = action.type === "samples" ? action.heading : undefined;

  return (
    <div className={layout.page}>
      <PageMasthead title={title} description={summary} parent={{ label: "Services", href: "/#services" }} />
      <section className={layout.panel} aria-labelledby="service-intro-title">
        <div className={`${layout.container} ${layout.row} ${styles.intro}`}>
          <div className={styles.copy}>
            <h2 id="service-intro-title">{heading}</h2>
            <div className={layout.rule} />
            <p>{description}</p>
            {action.type === "samples" && <ButtonLink variant="primary" href="#branding-samples">{action.label}</ButtonLink>}
            {action.type === "repair" && (
              <Button variant="primary" disabled>{action.label}</Button>
            )}
            {action.type === "contact" && (
              <ButtonLink variant="primary" href="/contact">{action.label}</ButtonLink>
            )}
          </div>
          <div id="service-media">
            {samples && <h3 className={styles.samples} id="branding-samples" tabIndex={-1}>{samples}</h3>}
            <CaptionedGallery title={samples ?? title} photos={photos} />
          </div>
        </div>
      </section>
      {topics && (
        <section className={`${layout.panel} ${layout.shaded}`} aria-labelledby="service-details-title">
          <div className={layout.container}>
            <h2 id="service-details-title">{topics.title}</h2>
            <ul className={styles.topics} role="list">
              {topics.items.map((topic) => (
                <li key={topic.title}>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <QuotePrompt {...enquiry} href="/contact" />
    </div>
  );
}
