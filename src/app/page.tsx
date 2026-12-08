import { Button, ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowRight, Paintbrush, PanelTop, Phone, Smartphone, Square, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PartnerLogoSlideshow } from "@/components/home/partner-logo-slideshow";
import { TestimonialCarousel } from "@/components/home/testimonial-carousel";
import { TestimonialCard } from "@/components/wireframe/testimonial-card";
import { testimonials } from "@/content/testimonials";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import styles from "@/components/home/home.module.css";
import featuredStyles from "@/components/home/featured-projects.module.css";
import productStyles from "@/components/home/product-grid.module.css";
import { CompanyStatistics } from "@/components/wireframe/company-statistics";
import {
  directoryIntroductions,
  hero,
  homeProducts,
} from "@/content/home-content";
import { featuredProjects } from "@/content/projects";
import { companyQuote } from "@/content/company-content";
import { services, type ServiceSlug } from "@/content/site-navigation";

const serviceIconProps = { strokeWidth: 1.5, "aria-hidden": true, focusable: "false" } as const;

const serviceIcons = {
  "smart-mobile-access": <Smartphone {...serviceIconProps} />,
  "door-repair-and-services": (
    <>
      <Square {...serviceIconProps} />
      <Wrench className={styles.repairSpanner} {...serviceIconProps} />
    </>
  ),
  "door-branding": (
    <>
      <PanelTop {...serviceIconProps} />
      <span className={styles.shutterSlat} />
      <Paintbrush className={styles.shutterBrush} {...serviceIconProps} />
    </>
  ),
} satisfies Record<ServiceSlug, ReactNode>;

export default function HomePage() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroMedia}>
          <div className={styles.heroCrop}>
            <Image src={hero.image.src} alt={hero.image.alt} fill sizes="120vw" preload />
          </div>
        </div>
        <div className={styles.heroCopy}>
          <p className={styles.heroEyebrow}>{hero.eyebrow}</p>
          <h1 id="hero-title">{hero.titleLines[0]} <span>{hero.titleLines[1]}</span></h1>
          {hero.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className={styles.heroActions}>
            <ButtonLink variant="primary" href="/contact">Get a Quote</ButtonLink>
            <Link className={styles.heroProjectsLink} href="/projects">
              Our Projects <ArrowRight size={16} aria-hidden="true" focusable="false" />
            </Link>
          </div>
        </div>
      </section>

      <CompanyStatistics />

      <section id="services" className={styles.services} aria-labelledby="home-services-title">
        <div className={styles.container}>
          <SectionHeading id="home-services-title" title="What we do" />
          <p className={styles.servicesIntro}>{directoryIntroductions.services}</p>
          <ul className={styles.servicesGrid} role="list">
            {services.map(({ id, title, summary, href }) => (
              <li key={id}>
                <Link className={styles.serviceCard} href={href} aria-labelledby={`${id}-title`}>
                  <span className={styles.serviceIcon} aria-hidden="true">{serviceIcons[id]}</span>
                  <ArrowRight size={18} aria-hidden="true" focusable="false" />
                  <h3 id={`${id}-title`}>{title}</h3>
                  <p>{summary}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.repairCallout} role="group" aria-labelledby="home-repair-title">
            <div className={styles.repairCopy}>
              <h3 id="home-repair-title">Need a repair or service?</h3>
              <p>Roller door repairs and routine servicing.</p>
            </div>
            <div className={styles.repairActions}>
              <Button variant="primary" className={styles.repairButton} disabled aria-describedby="home-repair-availability">
                <Phone size={20} aria-hidden="true" focusable="false" />
                Call for repairs
              </Button>
              <p id="home-repair-availability">Calls are unavailable in this preview.</p>
              <Link className={styles.repairLink} href="/services/door-repair-and-services">See repair services</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className={styles.section} aria-labelledby="home-products-title">
        <div className={styles.container}>
          <SectionHeading id="home-products-title" title="What we offer" />
          <p className={styles.directoryIntro}>{directoryIntroductions.products}</p>
        </div>
        <ul className={productStyles.grid} role="list">
          {homeProducts.map(({ id, title, category, description, href, image }) => {
            const finalWordStart = title.lastIndexOf(" ");

            return (
              <li key={id}>
                <Link
                  className={productStyles.card}
                  data-product={id}
                  href={href}
                  aria-labelledby={`product-${id}-action product-${id}-title`}
                >
                  <Image
                    className={productStyles.image}
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 81rem) 25rem, (min-width: 62rem) 30vw, (min-width: 40rem) 45vw, 92vw"
                  />
                  <div className={productStyles.content}>
                    <span className={productStyles.category}>{category}</span>
                    <h3 className={productStyles.title} id={`product-${id}-title`}>
                      {finalWordStart < 0 ? title : <>{title.slice(0, finalWordStart)} <em>{title.slice(finalWordStart + 1)}</em></>}
                    </h3>
                    <p className={productStyles.description}>{description}</p>
                    <span className={productStyles.action} id={`product-${id}-action`}>
                      Explore product <ArrowRight size={14} aria-hidden="true" focusable="false" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`${styles.section} ${featuredStyles.section}`} aria-labelledby="home-projects-title">
        <div className={styles.container}>
          <SectionHeading id="home-projects-title" title="Featured Projects" />
        </div>
        <ul className={featuredStyles.grid} role="list">
          {featuredProjects.map(({ id, title, work, location, image, imagePosition, isIllustrative }) => {
            const titleWords = title.split(" ");
            const lastWord = titleWords.pop();
            const headingId = `featured-${id}-title`;
            const actionId = `featured-${id}-action`;
            const detailsId = `featured-${id}-details`;
            // The wide illustrations are scaled by tile height before being cropped.
            const imageSizes = isIllustrative
              ? "(min-width: 72rem) 100vw, 1152px"
              : "(min-width: 48rem) 33vw, 100vw";

            return (
              <li key={id}>
                <Link
                  className={featuredStyles.tile}
                  href={`/projects#${id}`}
                  prefetch={false}
                  scroll={false}
                  aria-labelledby={`${actionId} ${headingId}`}
                  aria-describedby={detailsId}
                >
                  <Image
                    className={featuredStyles.image}
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={imageSizes}
                    style={{ objectPosition: imagePosition }}
                  />
                  <div className={featuredStyles.copy}>
                    <span className={featuredStyles.label}>Featured Project</span>
                    <h3 id={headingId} className={featuredStyles.title}>
                      {titleWords.join(" ")} <em>{lastWord}</em>
                    </h3>
                    <p id={detailsId} className={featuredStyles.details}>
                      {work}{location && <> <span aria-hidden="true">·</span> {location}</>}
                      {isIllustrative && <span className={featuredStyles.credit}>Illustrative photo</span>}
                    </p>
                    <span id={actionId} className={featuredStyles.action}>
                      View project <ArrowRight size={14} aria-hidden="true" focusable="false" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.testimonials}`} aria-labelledby="home-testimonials-title">
        <div className={styles.container}>
          <SectionHeading id="home-testimonials-title" className={styles.testimonialsTitle} title="What customers say" />
          <TestimonialCarousel>
            {testimonials.map((testimonial) => (
              <li key={testimonial.id}><TestimonialCard {...testimonial} variant="carousel" /></li>
            ))}
          </TestimonialCarousel>
          <div className={styles.testimonialsAction}>
            <Link href="/testimonials">
              View more testimonials <ArrowRight size={16} aria-hidden="true" focusable="false" />
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.partners}`} aria-labelledby="home-partners-title">
        <div className={styles.container}>
          <SectionHeading id="home-partners-title" title="Partners we’ve worked with" />
          <p className={styles.partnerIntro}>
            From shops and hotels to public spaces,<br />
            we supply doors, shutters, and gates.
          </p>
        </div>
        <PartnerLogoSlideshow />
      </section>

      <QuotePrompt {...companyQuote} href="/contact" />
    </div>
  );
}
