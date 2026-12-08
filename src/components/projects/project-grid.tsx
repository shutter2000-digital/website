"use client";

import { Button } from "@/components/ui/button";
import { Expand } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { projectCategories, type Project, type ProjectFilter } from "@/content/projects";
import { MediaSlot } from "@/components/wireframe/media-slot";
import { PhotoDialog } from "@/components/wireframe/photo-dialog";
import layout from "@/components/wireframe/interior.module.css";
import styles from "./projects.module.css";

const filters = Object.keys(projectCategories) as ProjectFilter[];
const pageSize = 8;
const hoverCapability = "(any-hover: hover) and (prefers-reduced-motion: no-preference)";

function filterProjects(projects: readonly Project[], filter: ProjectFilter) {
  return filter === "all" ? projects : projects.filter(({ category }) => category === filter);
}

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  const [{ filter, limit }, setView] = useState<{ filter: ProjectFilter; limit: number }>({ filter: "all", limit: pageSize });
  const [active, setActive] = useState<{ project: Project; opener: HTMLButtonElement; index: number }>();
  const [cardRequest, setCardRequest] = useState<{ id: string; open: boolean }>();
  const [preview, setPreview] = useState<{ id: string; index: number }>();
  const filterGroup = useRef<HTMLDivElement>(null);
  const previewTimer = useRef<number>(undefined);
  const pressedPointer = useRef<string>(undefined);
  const matching = filterProjects(projects, filter);

  const resetPreview = useCallback(() => {
    window.clearInterval(previewTimer.current);
    setPreview(undefined);
  }, []);

  useEffect(() => {
    const capability = window.matchMedia?.(hoverCapability);
    capability?.addEventListener("change", resetPreview);
    return () => {
      window.clearInterval(previewTimer.current);
      capability?.removeEventListener("change", resetPreview);
    };
  }, [resetPreview]);

  useEffect(() => {
    function readHash() {
      const hash = window.location.hash.slice(1);
      const category = filters.find((item) => item === (hash === "installation-examples" ? "commercial" : hash));
      if (category) {
        resetPreview();
        setActive(undefined);
        setCardRequest(undefined);
        setView({ filter: category, limit: pageSize });
        filterGroup.current?.scrollIntoView?.({ block: "nearest" });
        return;
      }

      const project = projects.find(({ id }) => id === hash);
      if (!project) return;

      resetPreview();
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
  }, [projects, resetPreview]);

  useLayoutEffect(() => {
    if (!cardRequest) return;
    const button = document.getElementById(cardRequest.id);
    if (!(button instanceof HTMLButtonElement)) return;

    if (cardRequest.open) {
      const project = projects.find(({ id }) => id === cardRequest.id);
      if (project) {
        button.scrollIntoView?.({ block: "nearest" });
        setActive({ project, opener: button, index: 0 });
      }
    } else {
      button.focus();
    }
    setCardRequest(undefined);
  }, [cardRequest, projects]);

  function startPreview(project: Project, pointerType: string) {
    if (pointerType !== "mouse" || active || project.photos.length < 2 || !window.matchMedia?.(hoverCapability).matches) return;
    resetPreview();
    previewTimer.current = window.setInterval(() => {
      setPreview((current) => ({
        id: project.id,
        index: ((current?.id === project.id ? current.index : 0) + 1) % project.photos.length,
      }));
    }, 1400);
  }

  const visibleCount = Math.min(limit, matching.length);

  return (
    <section className={`${layout.panel} ${styles.index}`} aria-label="Project portfolio">
      <div className={layout.container}>
        <div className={styles.toolbar}>
          <div ref={filterGroup} className={styles.filters} role="group" aria-label="Filter projects">
            {filters.map((category) => (
              <Button
                key={category}
                aria-pressed={filter === category}
                onClick={() => {
                  if (category !== filter) {
                    resetPreview();
                    setView({ filter: category, limit: pageSize });
                  }
                }}
              >
                {projectCategories[category]}
              </Button>
            ))}
          </div>
          <p className={styles.count}>
            Showing {visibleCount} of {matching.length} {matching.length === 1 ? "project" : "projects"}
          </p>
        </div>
        <ul id="project-grid" className={styles.grid} role="list">
          {matching.slice(0, limit).map((project) => {
            const index = preview?.id === project.id ? preview.index : 0;
            const photo = project.photos[index];
            return (
              <li key={project.id}>
                <button
                  className={`${styles.card} ${project.squareCover ? styles.square : ""}`}
                  id={project.id}
                  type="button"
                  aria-haspopup="dialog"
                  aria-labelledby={`${project.id}-title`}
                  aria-describedby={`${project.id}-work`}
                  onPointerEnter={(event) => startPreview(project, event.pointerType)}
                  onPointerLeave={resetPreview}
                  onPointerDown={(event) => { pressedPointer.current = event.pointerType; }}
                  onClick={(event) => {
                    const startIndex = event.detail > 0 && pressedPointer.current === "mouse" ? index : 0;
                    pressedPointer.current = undefined;
                    resetPreview();
                    setActive({ project, opener: event.currentTarget, index: startIndex });
                  }}
                >
                  <MediaSlot
                    image={photo.image}
                    label={`Photo placeholder · ${photo.caption}`}
                    className={styles.cover}
                    sizes="(min-width: 70rem) 31rem, (min-width: 48rem) 45vw, 92vw"
                  />
                  <span className={styles.details}>
                    <span className={styles.caption}>
                      <strong id={`${project.id}-title`}>{project.title}</strong>
                      <span id={`${project.id}-work`}>
                        {project.work}{project.location && ` · ${project.location}`}
                      </span>
                    </span>
                    <span className={styles.view}><Expand size={16} aria-hidden="true" focusable="false" /></span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {matching.length > limit && (
          <Button
            className={styles.loadMore}
            aria-controls="project-grid"
            onClick={() => {
              setCardRequest({ id: matching[limit].id, open: false });
              setView({ filter, limit: limit + pageSize });
            }}
          >
            More installation examples
          </Button>
        )}
      </div>
      {active && <PhotoDialog title={active.project.title} photos={active.project.photos} startIndex={active.index} opener={active.opener} onClose={() => setActive(undefined)} />}
    </section>
  );
}
