import Link from "next/link";
import { products, services } from "@/content/site-navigation";
import styles from "./site-shell.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          <section aria-labelledby="footer-company">
            <h2 id="footer-company">Who we are</h2>
            <div className={styles.logoPlaceholder}>Company logo</div>
            <p>Shutter 2000 Plus</p>
            <p>Prototype for internal review</p>
          </section>
          <section aria-labelledby="footer-links">
            <h2 id="footer-links">Company links</h2>
            <ul className={styles.footerLinks}>
              {services.map(({ id, title, href }) => <li key={id}><Link href={href}>{title}</Link></li>)}
              {products.map(({ id, title, href }) => <li key={id}>{href ? <Link href={href}>{title}</Link> : title}</li>)}
            </ul>
          </section>
          <section aria-labelledby="footer-contact">
            <h2 id="footer-contact">Contact info</h2>
            <p>Contact details are pending.</p>
          </section>
        </div>
        <div className={styles.footerSecondary}>
          <span>Shutter 2000 Plus</span>
          <nav aria-label="Footer navigation">
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/preview">Preview guide</Link></li>
              <li><a href="#top">Back to top</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
