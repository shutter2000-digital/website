import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/project-grid";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import layout from "@/components/wireframe/interior.module.css";
import { projectPortfolio, projects } from "@/content/projects";
import styles from "@/components/projects/projects.module.css";

export const metadata: Metadata = { title: projectPortfolio.title, description: projectPortfolio.summary };

export default function ProjectsPage() {
  return (
    <div className={`${layout.page} ${styles.portfolio}`}>
      <PageMasthead title={projectPortfolio.title} description={projectPortfolio.summary} image="/images/headings/projects.webp" />
      <ProjectGrid projects={projects} />
      <QuotePrompt {...projectPortfolio.quote} href="/contact" />
    </div>
  );
}
