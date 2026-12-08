import { companyStatistics } from "@/content/company-content";
import { CompanyStatisticsFigures } from "./company-statistics-figures";
import styles from "./company-statistics.module.css";
import layout from "./interior.module.css";

export function CompanyStatistics() {
  return (
    <section className={`${layout.shaded} ${styles.section}`} aria-label="Company statistics">
      <CompanyStatisticsFigures figures={companyStatistics} />
      <p className={`${layout.container} ${styles.source}`}>Figures from the archived company website</p>
    </section>
  );
}
