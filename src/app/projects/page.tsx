import { ProjectGrid } from "@/components/projects/project-grid";
import { PageMasthead } from "@/components/wireframe/page-masthead";
import { QuotePrompt } from "@/components/wireframe/quote-prompt";
import layout from "@/components/wireframe/interior.module.css";
import { projectPortfolio, projects } from "@/content/projects";
import { pageMetadata, sitePaths } from "@/lib/seo";
import styles from "@/components/projects/projects.module.css";

const headingImage = "/images/headings/projects.webp";

export const metadata = pageMetadata({
  path: sitePaths.projects,
  title: "Roller Door, Shutter & Gate Projects",
  description: "Browse residential and commercial installations by Shutter 2000 Plus, including roller shutters at One Galle Face and New Manning Market.",
  image: { src: headingImage },
});

export default function ProjectsPage() {
  return (
    <div className={`${layout.page} ${styles.portfolio}`}>
      <PageMasthead path={sitePaths.projects} title={projectPortfolio.title} description={projectPortfolio.summary} image={headingImage} />
      <ProjectGrid projects={projects} />
      <QuotePrompt {...projectPortfolio.quote} href="/contact" />
    </div>
  );
}
