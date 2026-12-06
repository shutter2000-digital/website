import Link from "next/link";
import styles from "./interior.module.css";

export function PageMasthead({ title, description, parent }: {
  title: string;
  description: string;
  parent?: { label: string; href: string };
}) {
  return (
    <section className={styles.masthead} aria-labelledby="page-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          {parent && <><Link href={parent.href}>{parent.label}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page">{title}</span>
        </nav>
        <h1 id="page-title">{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
