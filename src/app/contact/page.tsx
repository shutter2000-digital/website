import { ButtonLink } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import layout from "@/components/wireframe/interior.module.css";
import { companyQuote } from "@/content/company-content";
import { contactContent } from "@/content/contact";
import styles from "./contact.module.css";
import { ContactForm } from "./contact-form";
import { ShowroomMap } from "./showroom-map";

export const metadata: Metadata = { title: contactContent.title, description: contactContent.summary };

export default function ContactPage() {
  const { title, summary, company, address, officePhones, email, formStatus, showroom } = contactContent;

  return (
    <div className={layout.page}>
      <PageMasthead title={title} description={summary} image="/images/headings/contact.webp" />
      <div className={layout.panel}>
        <div className={`${layout.container} ${layout.row} ${styles.contactRow}`}>
          <section aria-labelledby="contact-details">
            <h2 id="contact-details" className={styles.heading}>Call us</h2>
            <div className={layout.rule} />
            <ul className={styles.contactCards}>
              <li>
                <a className={styles.contactCard} href={showroom.map.directionsUrl} target="_blank" rel="noreferrer">
                  <MapPin size={20} aria-hidden="true" focusable="false" />
                  <span><span className={styles.cardLabel}>Address</span><span className={styles.cardValue}>{company}<br />{address[0]}<br />{address[1]}</span></span>
                </a>
              </li>
              <li>
                <div className={styles.contactCard}>
                  <Phone size={20} aria-hidden="true" focusable="false" />
                  <span><span className={styles.cardLabel}>Phone</span><span className={styles.cardValue}>
                    {officePhones.map((phone) => <a key={phone} href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>)}
                  </span></span>
                </div>
              </li>
              <li>
                <a className={styles.contactCard} href={`mailto:${email}`}>
                  <Mail size={20} aria-hidden="true" focusable="false" />
                  <span><span className={styles.cardLabel}>E-mail</span><span className={styles.cardValue}>{email}</span></span>
                </a>
              </li>
            </ul>
          </section>
          <section id="contact-form" aria-labelledby="contact-enquiry" tabIndex={-1}>
            <h2 id="contact-enquiry" className={styles.heading}>Get in touch with us</h2>
            <div className={layout.rule} />
            <ContactForm formStatus={formStatus} />
          </section>
        </div>
      </div>
      <section className={`${layout.panel} ${layout.shaded}`} aria-labelledby="showroom-title">
        <div className={`${layout.container} ${layout.row} ${styles.showroom}`}>
          <div className={styles.location}>
            <h2 id="showroom-title" className={styles.heading}>{showroom.title}</h2>
            <div className={layout.rule} />
            <p><strong>{company}</strong><br />{showroom.address}</p>
            <ButtonLink href={showroom.map.directionsUrl} target="_blank" rel="noreferrer" variant="primary">
              <MapPin size={16} aria-hidden="true" focusable="false" />
              Get Directions
            </ButtonLink>
          </div>
          <ShowroomMap src={showroom.map.embedUrl} />
        </div>
      </section>
      <QuotePrompt {...companyQuote} label="Go to enquiry form" href="#contact-form" />
    </div>
  );
}
