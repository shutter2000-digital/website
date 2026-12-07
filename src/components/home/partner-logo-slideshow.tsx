import { MediaSlot } from "@/components/wireframe/media-slot";
import { partnerLogos } from "@/content/home-content";
import styles from "./partner-logo-slideshow.module.css";

export function PartnerLogoSlideshow() {
  return (
    <div className={styles.viewport}>
      <div className={styles.track} id="partner-logo-track">
        {[false, true].map((duplicate) => (
          <ul
            key={duplicate ? "loop" : "partners"}
            className={styles.logos}
            role="list"
            aria-hidden={duplicate || undefined}
          >
            {partnerLogos.map(({ id, image }, index) => (
              <li key={id} className={styles.item}>
                <MediaSlot
                  className={styles.logo}
                  image={image && duplicate ? { ...image, alt: "" } : image}
                  label={"Partner logo placeholder " + (index + 1)}
                  fit="contain"
                  sizes="(min-width: 72rem) 12rem, (min-width: 62rem) 19vw, (min-width: 48rem) 23vw, (min-width: 36rem) 30vw, 44vw"
                  exposePlaceholder={!duplicate}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
