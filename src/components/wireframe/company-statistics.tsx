import { companyStatistics } from "@/content/company-content";
import { CompanyStatisticsFigures } from "./company-statistics-figures";
import styles from "./company-statistics.module.css";

export function CompanyStatistics() {
  return (
    <section className={styles.section} aria-label="Company statistics">
      <CompanyStatisticsFigures figures={companyStatistics} />
    </section>
  );
}
