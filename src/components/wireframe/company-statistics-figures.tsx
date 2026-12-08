"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./company-statistics.module.css";
import layout from "./interior.module.css";

const countDuration = 900;
const formatNumber = new Intl.NumberFormat("en-US");

export function CompanyStatisticsFigures({ figures }: {
  figures: readonly { label: string; value: number }[];
}) {
  const gridRef = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || typeof window.IntersectionObserver !== "function" || typeof window.matchMedia !== "function") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || reducedMotion.matches) return;
      observer.disconnect();

      const start = performance.now();
      setProgress(0);

      function tick(now: number) {
        const elapsed = Math.min(Math.max(now - start, 0) / countDuration, 1);
        setProgress(1 - (1 - elapsed) ** 2);
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    });

    function stop() {
      observer.disconnect();
      cancelAnimationFrame(frame);
    }

    function handleMotionPreference() {
      if (reducedMotion.matches) {
        stop();
        setProgress(1);
      }
    }

    observer.observe(grid);
    reducedMotion.addEventListener("change", handleMotionPreference);

    return () => {
      stop();
      reducedMotion.removeEventListener("change", handleMotionPreference);
    };
  }, []);

  return (
    <dl className={`${layout.container} ${styles.grid}`} ref={gridRef}>
      {figures.map(({ label, value }) => (
        <div key={label} className={styles.statistic}>
          <dt>{label}</dt>
          <dd>
            <span className="sr-only">{formatNumber.format(value)}</span>
            <span aria-hidden="true">{formatNumber.format(Math.round(value * progress))}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
