import Link from "next/link";
import styles from "./interior.module.css";
import { PhotoHeading } from "./photo-heading";

export function PageMasthead({ title, description, parent, image, focus }: {
  title: string;
  description: string;
  parent?: { label: string; href: string };
  image?: string;
  focus?: `${number}%`;
}) {
  const breadcrumb = (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      {parent && <><Link href={parent.href}>{parent.label}</Link><span aria-hidden="true">/</span></>}
      <span aria-current="page">{title}</span>
    </nav>
  );

  return (
    <section className={image ? undefined : styles.masthead} aria-labelledby="page-title">
      {image ? (
        <PhotoHeading id="page-title" level="h1" title={title} description={description} image={image} before={breadcrumb} focus={focus} />
      ) : (
        <div className={styles.container}>
          {breadcrumb}
          <h1 id="page-title">{title}</h1>
          <p>{description}</p>
        </div>
      )}
    </section>
  );
}
