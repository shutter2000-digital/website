import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { companyLogo } from "@/content/company-content";
import footer from "@/content/site-footer.json";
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
            <p className="s2f-description">{footer.description}</p>
            <ul className="s2f-social" aria-label="Social media">
              {footer.socialLinks.map(({ name, href, path }) => (
                <li key={name}>
                  <a href={href} aria-label={name}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={path} /></svg>
                  </a>
                </li>
              ))}
            </ul>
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
            <address>
              {footer.company}
              {footer.address.map((line) => <Fragment key={line}><br />{line}</Fragment>)}
            </address>
            <ul className="s2f-links">
              {footer.officePhones.map((phone) => <li key={phone}><a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a></li>)}
              <li className="s2f-hotline">Hotline {footer.hotline}</li>
              <li><a href={`mailto:${footer.email}`}>{footer.email}</a></li>
            </ul>
          </section>
        </div>
        <div className="s2f-credits">
          <p>© {footer.copyrightYear} {footer.company} <span aria-hidden="true">·</span> All rights reserved</p>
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
