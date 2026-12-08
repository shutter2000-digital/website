import styles from "./section-heading.module.css";

export function SectionHeading({ title, id, className }: {
  title: string;
  id?: string;
  className?: string;
}) {
  const finalWordStart = title.lastIndexOf(" ");

  return (
    <h2 id={id} className={className ? `${styles.title} ${className}` : styles.title}>
      {finalWordStart < 0 ? title : <>{title.slice(0, finalWordStart)} <em>{title.slice(finalWordStart + 1)}</em></>}
    </h2>
  );
}
