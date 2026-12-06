import { HomeGallery } from "@/components/home/home-gallery";
import { HomeMedia } from "@/components/home/home-media";
import styles from "@/components/home/home.module.css";
import {
  companyNotice,
  companyStatistics,
  featuredProjects,
  hero,
  homeProducts,
  homeServices,
  partnerLogos,
  testimonials,
} from "@/content/home-content";

export default function HomePage() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.container}>
          <div className={styles.heroBanner}>
            <HomeMedia
              image={hero.image}
              label="Hero image"
              className={styles.heroMedia}
              sizes="(min-width: 80rem) 72rem, 92vw"
              preload
            />
            <div className={styles.heroCopy}>
              <h1 id="hero-title">{hero.title}</h1>
              {hero.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className={styles.heroActions}>
                <button className={styles.primaryButton} type="button" disabled>Get a quote</button>
                <button className={styles.button} type="button" disabled>Our projects</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.compact} ${styles.shaded}`} aria-label="Company-name notice">
        <p className={styles.container} lang={companyNotice.language}>{companyNotice.text}</p>
      </section>

      <section className={`${styles.section} ${styles.shaded}`} aria-label="Company statistics">
        <dl className={`${styles.container} ${styles.statsGrid}`}>
          {companyStatistics.map(({ label, value }) => (
            <div key={label} className={styles.statistic}>
              <dt>{label}</dt>
              <dd aria-label={value ? undefined : "Figure pending verification"}>{value ?? "—"}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="home-services-title">
        <div className={styles.container}>
          <h2 id="home-services-title">What we do</h2>
          <ul className={styles.servicesGrid} role="list">
            {homeServices.map(({ id, title, description, image }) => (
              <li key={id} className={styles.serviceCard}>
                <HomeMedia image={image} className={styles.serviceMedia} sizes="2rem" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span aria-hidden="true">→</span>
              </li>
            ))}
          </ul>
          <button className={styles.button} type="button" disabled>View all services</button>
          <div className={styles.repairCallout}>
            <p><strong>Need a repair or service?</strong></p>
            <button className={styles.primaryButton} type="button" disabled>Call for repairs</button>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="home-products-title">
        <div className={styles.container}>
          <h2 id="home-products-title" className={styles.centeredTitle}>What we offer</h2>
          <ul className={styles.productsGrid} role="list">
            {homeProducts.map(({ id, title, description, image }) => (
              <li key={id} className={styles.productCard}>
                <HomeMedia image={image} label="Product photo" className={styles.productMedia} sizes="(min-width: 48rem) 31vw, 92vw" />
                <h3>{title}</h3>
                {description && <p>{description}</p>}
                <button className={styles.button} type="button" aria-label={`Read more about ${title}`} disabled>Read more</button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.shaded}`} aria-labelledby="home-projects-title">
        <div className={styles.container}>
          <h2 id="home-projects-title" className={styles.centeredTitle}>Featured Projects</h2>
        </div>
        <HomeGallery className={styles.projectsGallery} label="Featured projects gallery">
          {featuredProjects.map(({ id, title, description, image }) => (
            <li key={id}>
              <figure>
                <HomeMedia
                  image={image}
                  label="Project photo"
                  className={styles.projectMedia}
                  sizes="(min-width: 62rem) 25vw, (min-width: 48rem) 33vw, (min-width: 36rem) 50vw, 100vw"
                />
                <figcaption className={styles.projectCaption}>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </HomeGallery>
      </section>

      <section className={styles.section} aria-labelledby="home-testimonials-title">
        <div className={styles.container}>
          <h2 id="home-testimonials-title" className={styles.ruledTitle}>What customers say</h2>
          <HomeGallery className={styles.testimonialsGallery} label="Testimonial gallery">
            {testimonials.map(({ id, name, quote, image }) => (
              <li key={id}>
                <figure className={styles.testimonialCard}>
                  <HomeMedia image={image} label="Portrait" className={styles.portraitMedia} sizes="4rem" />
                  {quote && <blockquote>{quote}</blockquote>}
                  <figcaption><strong>{name ?? "Testimonial pending"}</strong></figcaption>
                </figure>
              </li>
            ))}
          </HomeGallery>
        </div>
      </section>

      <section className={`${styles.section} ${styles.compact}`} aria-label="Partner logos">
        <div className={styles.container}>
          <HomeGallery className={styles.partnersGallery} label="Partner logo gallery">
            {partnerLogos.map(({ id, placeholder, image }) => (
              <li key={id}>
                <HomeMedia
                  image={image}
                  label={placeholder}
                  className={styles.partnerMedia}
                  sizes="(min-width: 62rem) 19vw, (min-width: 48rem) 24vw, (min-width: 36rem) 32vw, 46vw"
                  fit="contain"
                />
              </li>
            ))}
          </HomeGallery>
        </div>
      </section>

      <section className={`${styles.section} ${styles.shaded}`} aria-labelledby="home-quote-title">
        <div className={`${styles.container} ${styles.quote}`}>
          <h2 id="home-quote-title">Get a quote</h2>
          <p>Tell us what you need for your roller door, shutter, or gate project.</p>
          <button className={styles.primaryButton} type="button" disabled>Contact us</button>
        </div>
      </section>
    </div>
  );
}
