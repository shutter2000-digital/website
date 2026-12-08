import { Button } from "@/components/ui/button";
import { FieldLabel, Input, Textarea } from "@/components/ui/field";
import type { Metadata } from "next";
import { MediaSlot } from "@/components/wireframe/media-slot";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import layout from "@/components/wireframe/interior.module.css";
import { companyQuote } from "@/content/company-content";
import { contactContent, enquiryFields } from "@/content/contact";
import styles from "./contact.module.css";

export const metadata: Metadata = { title: contactContent.title, description: contactContent.summary };

export default function ContactPage() {
  const { title, summary, company, address, officePhones, email, formStatus, showroom } = contactContent;

  return (
    <div className={layout.page}>
      <PageMasthead title={title} description={summary} image="/images/headings/contact.webp" />
      <div className={layout.panel}>
        <div className={`${layout.container} ${layout.row} ${styles.contactRow}`}>
          <section aria-labelledby="contact-details">
            <h2 id="contact-details">Call us</h2>
            <dl className={styles.details}>
              <dt>Address</dt>
              <dd>{[company, ...address].join(", ")}</dd>
              <dt>Phone</dt>
              <dd>
                <ul>
                  {officePhones.map((phone) => <li key={phone}><a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a></li>)}
                </ul>
              </dd>
              <dt>E-mail</dt>
              <dd><a href={`mailto:${email}`}>{email}</a></dd>
            </dl>
          </section>
          <section id="contact-form" aria-labelledby="contact-enquiry" tabIndex={-1}>
            <h2 id="contact-enquiry">Get in touch with us</h2>
            <div className={styles.enquiry}>
              <p>{formStatus}</p>
              <div className={styles.fields} role="group" aria-label="Enquiry fields">
                {enquiryFields.map(({ id, label, type, required }) => (
                  <FieldLabel key={id} className={type === "textarea" ? styles.wide : undefined}>
                    <span>{label}{required && <span aria-hidden="true"> *</span>}</span>
                    {type === "textarea" ? <Textarea disabled />
                      : <Input type={type} disabled />}
                  </FieldLabel>
                ))}
              </div>
              <Button disabled>Send message</Button>
            </div>
          </section>
        </div>
      </div>
      <section className={`${layout.panel} ${layout.shaded}`} aria-labelledby="showroom-title">
        <div className={`${layout.container} ${layout.row} ${styles.showroom}`}>
          <div className={styles.location}>
            <h2 id="showroom-title">{showroom.title}</h2>
            <p>{showroom.address}</p>
            <Button disabled>Open in Google Maps</Button>
          </div>
          <MediaSlot label={showroom.map} sizes="(min-width: 80rem) 41rem, (min-width: 48rem) 54vw, 92vw" exposePlaceholder />
        </div>
      </section>
      <QuotePrompt {...companyQuote} label="Go to enquiry form" href="#contact-form" />
    </div>
  );
}
