import { companyStatistics } from "@/content/company-content";
import styles from "./company-statistics.module.css";
import layout from "./interior.module.css";

export function CompanyStatistics() {
  return (
    <section className={`${layout.panel} ${layout.shaded}`} aria-label="Company statistics">
      <p className={`${layout.container} ${styles.source}`}>Figures from the archived company website</p>
      <dl className={`${layout.container} ${styles.grid}`}>
        {companyStatistics.map(({ label, value }) => (
          <div key={label} className={styles.statistic}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
