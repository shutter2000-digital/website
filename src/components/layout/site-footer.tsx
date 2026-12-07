import Image from "next/image";
import Link from "next/link";
import { companyLogo } from "@/content/company-content";
import { products, services } from "@/content/site-navigation";

export function SiteFooter() {
  return (
    <footer className="s2-footer">
      <div className="s2f-inner">
        <div className="s2f-columns">
          <section aria-label="Company information">
            <Link className="s2f-logo" href="/" aria-label="Shutter 2000 Plus home">
              <Image {...companyLogo} unoptimized />
            </Link>
            <p className="s2f-description">Prototype for internal review</p>
          </section>
          <nav aria-labelledby="footer-catalogue">
            <h2 id="footer-catalogue">Products &amp; Services</h2>
            <ul className="s2f-links">
              {[...products, ...services].map(({ id, title, href }) => <li key={id}><Link href={href}>{title}</Link></li>)}
            </ul>
          </nav>
          <nav aria-labelledby="footer-company">
            <h2 id="footer-company">Company</h2>
            <ul className="s2f-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/testimonials">Testimonials</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </nav>
          <section aria-labelledby="footer-contact">
            <h2 id="footer-contact">Contact</h2>
            <p>Contact details are pending.</p>
          </section>
        </div>
        <div className="s2f-credits">
          <p>Shutter 2000 Plus · Website development preview</p>
          <nav aria-label="Footer navigation">
            <ul>
              <li><Link href="/preview">Preview guide</Link></li>
              <li><a href="#top">Back to top</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
