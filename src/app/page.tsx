import { Button, ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PartnerLogoSlideshow } from "@/components/home/partner-logo-slideshow";
import { TestimonialCarousel } from "@/components/home/testimonial-carousel";
import { TestimonialCard } from "@/components/wireframe/testimonial-card";
import { testimonials } from "@/content/testimonials";
import { ScrollGallery } from "@/components/wireframe/scroll-gallery";
import { MediaSlot } from "@/components/wireframe/media-slot";
import styles from "@/components/home/home.module.css";
import productStyles from "@/components/home/product-grid.module.css";
import { CompanyStatistics } from "@/components/wireframe/company-statistics";
import {
  companyNotice,
  directoryIntroductions,
  hero,
  homeProducts,
  homeServices,
} from "@/content/home-content";
import { featuredProjects } from "@/content/projects";
import { companyQuote } from "@/content/company-content";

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
          <p>{hero.description}</p>
          <div className={styles.heroActions}>
            <ButtonLink variant="primary" href="/contact">Get a Quote</ButtonLink>
            <Link className={styles.heroProjectsLink} href="/projects">
              Our Projects <ArrowRight size={16} aria-hidden="true" focusable="false" />
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.compact} ${styles.shaded} ${styles.notice}`} aria-label="Company-name notice">
        <p className={styles.container} lang={companyNotice.language}>{companyNotice.text}</p>
      </section>

      <CompanyStatistics />

      <section id="services" className={styles.section} aria-labelledby="home-services-title">
        <div className={styles.container}>
          <h2 id="home-services-title">What we do</h2>
          <p className={styles.directoryIntro}>{directoryIntroductions.services}</p>
          <ul className={styles.servicesGrid} role="list">
            {homeServices.map(({ id, title, description, image, href }) => (
              <li key={id}>
                <Link className={styles.serviceCard} href={href}>
                  <MediaSlot image={image} className={styles.serviceMedia} sizes="2rem" />
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <ArrowRight size={16} aria-hidden="true" focusable="false" />
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.repairCallout}>
            <p><strong>Need a repair or service?</strong></p>
            <Button variant="primary" className={styles.repairButton} disabled>Call for repairs</Button>
          </div>
        </div>
      </section>

      <section id="products" className={styles.section} aria-labelledby="home-products-title">
        <div className={styles.container}>
          <h2 id="home-products-title" className={styles.centeredTitle}>What we offer</h2>
          <p className={styles.directoryIntro}>{directoryIntroductions.products}</p>
        </div>
        <ul className={productStyles.grid} role="list">
          {homeProducts.map(({ id, title, category, description, href, image }) => (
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
                  <h3 className={productStyles.title} id={`product-${id}-title`}>{title}</h3>
                  <p className={productStyles.description}>{description}</p>
                  <span className={productStyles.action} id={`product-${id}-action`}>
                    <span className={productStyles.actionLabel}>Explore product</span>
                    <ArrowRight size={16} aria-hidden="true" focusable="false" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.shaded}`} aria-labelledby="home-projects-title">
        <div className={styles.container}>
          <h2 id="home-projects-title" className={styles.centeredTitle}>Featured Projects</h2>
        </div>
        <ScrollGallery className={styles.projectsGallery} label="Featured projects gallery">
          {featuredProjects.map(({ id, title, work, image }) => (
            <li key={id}>
              <Link className={styles.projectLink} href={`/projects#${id}`} prefetch={false} scroll={false}>
                <MediaSlot
                  image={image}
                  label="Project photo"
                  className={styles.projectMedia}
                  sizes="(min-width: 62rem) 25vw, (min-width: 48rem) 33vw, (min-width: 36rem) 50vw, 100vw"
                />
                <div className={styles.projectCaption}>
                  <strong>{title}</strong>
                  <p>{work}</p>
                </div>
              </Link>
            </li>
          ))}
        </ScrollGallery>
      </section>

      <section className={`${styles.section} ${styles.testimonials}`} aria-labelledby="home-testimonials-title">
        <div className={styles.container}>
          <h2 id="home-testimonials-title" className={styles.testimonialsTitle}>What customers <em>say</em></h2>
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
          <h2 id="home-partners-title" className={styles.centeredTitle}>Partners we’ve worked with</h2>
          <p className={styles.partnerIntro}>
            From shops and hotels to public spaces,<br />
            we supply doors, shutters, and gates.
          </p>
        </div>
        <PartnerLogoSlideshow />
      </section>

      <section className={styles.quoteSection} aria-labelledby="home-quote-title">
        <div className={styles.quoteMedia}>
          <Image
            src="/images/home-quote-roller-door.webp"
            alt=""
            fill
            sizes="(max-width: 44rem) 44rem, 100vw"
          />
        </div>
        <div className={`${styles.container} ${styles.quoteCopy}`}>
          <h2 className={styles.quoteTitle} id="home-quote-title">{companyQuote.title}</h2>
          <p>{companyQuote.description}</p>
          <ButtonLink className={styles.quoteAction} variant="primary" href="/contact">
            {companyQuote.label} <ArrowRight size={16} aria-hidden="true" focusable="false" />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
