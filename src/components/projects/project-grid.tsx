"use client";

import { useState } from "react";
import { projectCategories, type Project, type ProjectFilter } from "@/content/projects";
import { MediaSlot } from "@/components/wireframe/media-slot";
import { PhotoDialog } from "@/components/wireframe/photo-dialog";
import layout from "@/components/wireframe/interior.module.css";
import styles from "./projects.module.css";

const filters = Object.keys(projectCategories) as ProjectFilter[];

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [active, setActive] = useState<{ project: Project; opener: HTMLButtonElement }>();
  const matching = filter === "all" ? projects : projects.filter(({ category }) => category === filter);

  return (
    <section className={`${layout.panel} ${styles.index}`} aria-label="Project portfolio">
      <div className={layout.container}>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {filters.map((category) => (
            <button key={category} type="button" className={layout.button} aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {projectCategories[category]}
            </button>
          ))}
        </div>
        <ul id="project-grid" className={styles.grid} role="list">
          {matching.map((project) => (
            <li key={project.id}>
              <button
                className={`${styles.card} ${project.squareCover ? styles.square : ""}`}
                id={project.id}
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => setActive({ project, opener: event.currentTarget })}
              >
                <MediaSlot
                  image={project.photos[0].image}
                  label="Project photo placeholder"
                  className={styles.cover}
                  sizes="(min-width: 70rem) 31rem, (min-width: 48rem) 45vw, 92vw"
                />
                <span className={styles.caption}>
                  <strong>{project.title}</strong>
                  <span>{project.work}</span>
                </span>
                <span className={styles.view} aria-hidden="true">⤢</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {active && <PhotoDialog title={active.project.title} photos={active.project.photos} startIndex={0} opener={active.opener} onClose={() => setActive(undefined)} />}
    </section>
  );
}
