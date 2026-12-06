import type { Metadata } from "next";
import { Fragment } from "react";
import { MediaSlot } from "@/components/wireframe/media-slot";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import layout from "@/components/wireframe/interior.module.css";
import { contactContent, enquiryFields } from "@/content/contact";
import styles from "./contact.module.css";

export const metadata: Metadata = { title: contactContent.title, description: contactContent.summary };

export default function ContactPage() {
  const { title, summary, details, formStatus, showroom } = contactContent;

  return (
    <div className={layout.page}>
      <PageMasthead title={title} description={summary} />
      <div className={layout.panel}>
        <div className={`${layout.container} ${layout.row} ${styles.contactRow}`}>
          <section aria-labelledby="contact-details">
            <h2 id="contact-details">Call us</h2>
            <dl className={styles.details}>
              {details.map(({ label, value }) => (
                <Fragment key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </Fragment>
              ))}
            </dl>
          </section>
          <section aria-labelledby="contact-enquiry">
            <h2 id="contact-enquiry">Get in touch with us</h2>
            <div id="contact-form" className={styles.enquiry}>
              <p>{formStatus}</p>
              <div className={styles.fields} role="group" aria-label="Enquiry fields">
                {enquiryFields.map(({ id, label, type, required }) => (
                  <label key={id} className={type === "textarea" ? styles.wide : undefined}>
                    <span>{label}{required && <span aria-hidden="true"> *</span>}</span>
                    {type === "textarea" ? <textarea disabled />
                      : <input type={type} disabled />}
                  </label>
                ))}
              </div>
              <button className={layout.button} type="button" disabled>Send message</button>
            </div>
          </section>
        </div>
      </div>
      <section className={`${layout.panel} ${layout.shaded}`} aria-labelledby="showroom-title">
        <div className={`${layout.container} ${layout.row} ${styles.showroom}`}>
          <div className={styles.location}>
            <h2 id="showroom-title">{showroom.title}</h2>
            <p>{showroom.address}</p>
            <button className={layout.button} type="button" disabled>Open in Google Maps</button>
          </div>
          <MediaSlot label={showroom.map} sizes="(min-width: 80rem) 41rem, (min-width: 48rem) 54vw, 92vw" exposePlaceholder />
        </div>
      </section>
    </div>
  );
}
