import Link from "next/link";
import { BreadcrumbStructuredData } from "@/components/seo/structured-data";
import styles from "./interior.module.css";
import { PhotoHeading } from "./photo-heading";

export function PageMasthead({ path, title, description, parent, image, focus }: {
  path: string;
  title: string;
  description: string;
  parent?: { label: string; href: string };
  image?: string;
  focus?: `${number}%`;
}) {
  const breadcrumb = (
    <nav className={image ? `${styles.breadcrumbs} ${styles.breadcrumbsOnPhoto}` : styles.breadcrumbs} aria-label="Breadcrumb">
      <ol role="list">
        <li><Link href="/">Home</Link></li>
        {parent && (
          <li>
            <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>
            <Link href={parent.href}>{parent.label}</Link>
          </li>
        )}
        <li>
          <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </li>
      </ol>
    </nav>
  );

  return (
    <section className={styles.masthead} aria-labelledby="page-title">
      <BreadcrumbStructuredData items={[
        { label: "Home", href: "/" },
        ...(parent ? [parent] : []),
        { label: title, href: path },
      ]} />
      {image ? (
        <PhotoHeading id="page-title" level="h1" title={title} description={description} image={image} focus={focus}>
          {breadcrumb}
        </PhotoHeading>
      ) : (
        <div className={styles.mastheadCopy}>
          <h1 id="page-title">{title}</h1>
          <p>{description}</p>
          {breadcrumb}
        </div>
      )}
    </section>
  );
}
