import { ButtonLink } from "@/components/ui/button";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import layout from "@/components/wireframe/interior.module.css";
import { contactContent } from "@/content/contact";
import { pageMetadata, sitePaths } from "@/lib/seo";
import styles from "./contact.module.css";

const headingImage = "/images/headings/contact.webp";

export const metadata = pageMetadata({
  path: sitePaths.contact,
  title: contactContent.title,
  description: "Find contact details and directions to the Shutter 2000 Plus showroom in Dehiwala, Sri Lanka. Ask about roller doors, shutters, gates and repairs.",
  image: { src: headingImage },
});

export default function ContactPage() {
  const { title, summary, introduction, company, address, officePhones, email, showroom } = contactContent;

  return (
    <div className={layout.page}>
      <PageMasthead path={sitePaths.contact} title={title} description={summary} image={headingImage} />
      <div className={`${layout.panel} ${styles.contactPanel}`}>
        <div className={`${layout.container} ${layout.row} ${styles.contactRow}`}>
          <section aria-labelledby="contact-details">
            <h2 id="contact-details">Contact us</h2>
            <p className={styles.detailsIntro}>{introduction}</p>
            <dl className={styles.details}>
              <div>
                <dt><MapPin aria-hidden="true" focusable="false" /> Address</dt>
                <dd>
                  <strong>{company}</strong>
                  <span>{address.join(", ")}</span>
                </dd>
              </div>
              <div>
                <dt><Phone aria-hidden="true" focusable="false" /> Phone</dt>
                <dd>
                  <ul>
                    {officePhones.map((phone) => <li key={phone}><a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a></li>)}
                  </ul>
                </dd>
              </div>
              <div className={styles.emailDetail}>
                <dt><Mail aria-hidden="true" focusable="false" /> E-mail</dt>
                <dd><a href={`mailto:${email}`}>{email}</a></dd>
              </div>
            </dl>
          </section>
          <section className={styles.enquiry} aria-labelledby="contact-enquiry">
            <h2 id="contact-enquiry">Request a quote</h2>
            <p>Tell us what you need and where the work will take place. Include any measurements or photos you have when you email us.</p>
            <div className={styles.enquiryActions}>
              <ButtonLink href={`mailto:${email}`} variant="primary" className={styles.action}>
                <Mail size={16} aria-hidden="true" focusable="false" /> Email us
              </ButtonLink>
              <ButtonLink href={`tel:${officePhones[0].replaceAll(" ", "")}`} variant="outline" className={styles.action}>
                <Phone size={16} aria-hidden="true" focusable="false" /> Call our office
              </ButtonLink>
            </div>
          </section>
        </div>
      </div>
      <section className={`${layout.panel} ${styles.showroomPanel}`} aria-labelledby="showroom-title">
        <div className={`${layout.container} ${layout.row} ${styles.showroom}`}>
          <div className={styles.location}>
            <h2 id="showroom-title">{showroom.title}</h2>
            <p>{showroom.address}</p>
            <ButtonLink href={showroom.mapsUrl} target="_blank" rel="noopener" variant="primary" className={styles.action}>
              Open in Google Maps <ArrowRight aria-hidden="true" focusable="false" size={16} />
            </ButtonLink>
          </div>
          <iframe
            className={styles.map}
            title="Shutter 2000 Plus showroom map"
            src={showroom.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>
    </div>
  );
}
