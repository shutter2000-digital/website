import Image from "next/image";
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
            {partnerLogos.map(({ src, alt }) => (
              <li key={src} className={styles.item}>
                <div className={styles.logo}>
                  <Image
                    src={src}
                    alt={duplicate ? "" : alt}
                    fill
                    sizes="(min-width: 72rem) 12rem, (min-width: 62rem) 19vw, (min-width: 48rem) 23vw, (min-width: 36rem) 30vw, 44vw"
                    loading="eager"
                    fetchPriority="low"
                  />
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
