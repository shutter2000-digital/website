"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projectCategories, type Project, type ProjectFilter } from "@/content/projects";
import { MediaSlot } from "@/components/wireframe/media-slot";
import { PhotoDialog } from "@/components/wireframe/photo-dialog";
import layout from "@/components/wireframe/interior.module.css";
import styles from "./projects.module.css";

const filters = Object.keys(projectCategories) as ProjectFilter[];
const pageSize = 8;

function filterProjects(projects: readonly Project[], filter: ProjectFilter) {
  return filter === "all" ? projects : projects.filter(({ category }) => category === filter);
}

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  const [{ filter, limit }, setView] = useState<{ filter: ProjectFilter; limit: number }>({ filter: "all", limit: pageSize });
  const [active, setActive] = useState<{ project: Project; opener: HTMLButtonElement }>();
  const [cardRequest, setCardRequest] = useState<{ id: string; open: boolean }>();
  const filterGroup = useRef<HTMLDivElement>(null);
  const matching = filterProjects(projects, filter);

  useEffect(() => {
    function readHash() {
      const hash = window.location.hash.slice(1);
      const category = filters.find((item) => item === (hash === "installation-examples" ? "commercial" : hash));
      if (category) {
        setActive(undefined);
        setCardRequest(undefined);
        setView({ filter: category, limit: pageSize });
        filterGroup.current?.scrollIntoView?.({ block: "nearest" });
        return;
      }

      const project = projects.find(({ id }) => id === hash);
      if (!project) return;

      setActive(undefined);
      setView((current) => {
        const filter = current.filter === project.category ? current.filter : "all";
        const index = filterProjects(projects, filter).indexOf(project);
        const required = Math.ceil((index + 1) / pageSize) * pageSize;
        return { filter, limit: Math.max(required, filter === current.filter ? current.limit : pageSize) };
      });
      setCardRequest({ id: project.id, open: true });
    }

    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [projects]);

  useLayoutEffect(() => {
    if (!cardRequest) return;
    const button = document.getElementById(cardRequest.id);
    if (!(button instanceof HTMLButtonElement)) return;

    if (cardRequest.open) {
      const project = projects.find(({ id }) => id === cardRequest.id);
      if (project) {
        button.scrollIntoView?.({ block: "nearest" });
        setActive({ project, opener: button });
      }
    } else {
      button.focus();
    }
    setCardRequest(undefined);
  }, [cardRequest, projects]);

  return (
    <section className={`${layout.panel} ${styles.index}`} aria-label="Project portfolio">
      <div className={layout.container}>
        <div ref={filterGroup} className={styles.filters} role="group" aria-label="Filter projects">
          {filters.map((category) => (
            <button
              key={category}
              type="button"
              className={layout.button}
              aria-pressed={filter === category}
              onClick={() => {
                if (category !== filter) setView({ filter: category, limit: pageSize });
              }}
            >
              {projectCategories[category]}
            </button>
          ))}
        </div>
        <ul id="project-grid" className={styles.grid} role="list">
          {matching.slice(0, limit).map((project) => (
            <li key={project.id}>
              <button
                className={`${styles.card} ${project.squareCover ? styles.square : ""}`}
                id={project.id}
                type="button"
                aria-haspopup="dialog"
                aria-labelledby={`${project.id}-title`}
                aria-describedby={`${project.id}-work`}
                onClick={(event) => setActive({ project, opener: event.currentTarget })}
              >
                <MediaSlot
                  image={project.photos[0].image}
                  label="Project photo placeholder"
                  className={styles.cover}
                  sizes="(min-width: 70rem) 31rem, (min-width: 48rem) 45vw, 92vw"
                />
                <span className={styles.caption}>
                  <strong id={`${project.id}-title`}>{project.title}</strong>
                  <span id={`${project.id}-work`}>{project.work}</span>
                </span>
                <span className={styles.view} aria-hidden="true">⤢</span>
              </button>
            </li>
          ))}
        </ul>
        {matching.length > limit && (
          <button
            className={`${layout.button} ${styles.loadMore}`}
            type="button"
            aria-controls="project-grid"
            onClick={() => {
              setCardRequest({ id: matching[limit].id, open: false });
              setView({ filter, limit: limit + pageSize });
            }}
          >
            More installation examples
          </button>
        )}
      </div>
      {active && <PhotoDialog title={active.project.title} photos={active.project.photos} startIndex={0} opener={active.opener} onClose={() => setActive(undefined)} />}
    </section>
  );
}
