import { Button, ButtonLink } from "@/components/ui/button";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaptionedGallery } from "@/components/wireframe/captioned-gallery";
import { MediaSlot } from "@/components/wireframe/media-slot";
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

  const { id, title, summary, heading, description, action, media, topics, enquiry } = service;
  const samples = action.type === "samples" ? action.heading : undefined;

  return (
    <div className={id === "smart-mobile-access" ? `${layout.page} ${styles.smartAccess}` : layout.page}>
      <PageMasthead
        title={title}
        description={summary}
        parent={{ label: "Services", href: "/#services" }}
        image={service.headingImage}
      />
      <section className={`${layout.panel} ${styles.introPanel}`} aria-labelledby="service-intro-title">
        <div className={`${layout.container} ${layout.row} ${styles.intro}`}>
          <div className={styles.copy}>
            <h2 id="service-intro-title">{heading}</h2>
            <div className={`${layout.rule} ${styles.introRule}`} aria-hidden="true" />
            <p>{description}</p>
            {action.type === "samples" && <ButtonLink variant="primary" href="#branding-samples">{action.label}</ButtonLink>}
            {action.type === "repair" && (
              <div className={styles.repairAction}>
                <Button variant="primary" disabled aria-describedby="service-repair-availability">{action.label}</Button>
                <p id="service-repair-availability" className={styles.repairNote}>Calls are unavailable in this preview.</p>
              </div>
            )}
            {action.type === "contact" && (
              <ButtonLink variant="primary" href="/contact">{action.label}</ButtonLink>
            )}
          </div>
          <div id="service-media">
            {samples && <h3 className={styles.samples} id="branding-samples" tabIndex={-1}>{samples}</h3>}
            {media.type === "image" ? (
              <figure>
                <MediaSlot
                  image={media.image}
                  className={styles.staticPhoto}
                  sizes="(min-width: 80rem) 39rem, (min-width: 48rem) 52vw, 92vw"
                />
                <figcaption className={styles.photoCaption}>{media.caption}</figcaption>
              </figure>
            ) : (
              <CaptionedGallery title={samples ?? title} photos={media.photos} />
            )}
          </div>
        </div>
      </section>
      {topics && (
        <section className={`${layout.panel} ${layout.shaded} ${styles.topicsPanel}`} aria-labelledby="service-details-title">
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
