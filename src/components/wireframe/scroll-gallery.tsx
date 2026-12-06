"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./scroll-gallery.module.css";

function firstVisibleIndex(track: HTMLUListElement) {
  const left = track.getBoundingClientRect().left;
  const visible = Array.from(track.children).findIndex((item) => item.getBoundingClientRect().right > left + 1);
  return Math.max(0, visible);
}

export function ScrollGallery({ children, className, label, onIndexChange }: {
  children: ReactNode;
  className: string;
  label: string;
  onIndexChange?: (index: number) => void;
}) {
  const track = useRef<HTMLUListElement>(null);
  const total = Children.count(children);
  const [position, setPosition] = useState({ index: 0, atStart: true, atEnd: total <= 1 });

  useEffect(() => {
    const list = track.current;
    if (!list) return;

    const update = () => {
      const index = firstVisibleIndex(list);
      const atStart = list.scrollLeft <= 1;
      const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
      onIndexChange?.(index);
      setPosition((current) =>
        current.index === index && current.atStart === atStart && current.atEnd === atEnd
          ? current
          : { index, atStart, atEnd },
      );
    };

    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update);
    observer?.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      list.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [total, onIndexChange]);

  function step(direction: -1 | 1) {
    const list = track.current;
    if (!list) return;

    const item = list.children[firstVisibleIndex(list) + direction];
    if (item) {
      const distance = item.getBoundingClientRect().left - list.getBoundingClientRect().left;
      list.scrollBy({ left: distance });
    }
  }

  return (
    <div className={`${styles.gallery} ${className}`} role="group" aria-label={label}>
      <ul
        ref={track}
        className={styles.track}
        role="list"
        tabIndex={0}
        aria-label={`${label} items`}
      >
        {children}
      </ul>
      {total > 1 && (
        <div className={styles.controls}>
          <Button variant="gallery" aria-label={`Previous item in ${label}`} disabled={position.atStart} onClick={() => step(-1)}>
            <ChevronLeft size={18} aria-hidden="true" focusable="false" />
          </Button>
          <output aria-label={`${label} position`}>{position.index + 1} / {total}</output>
          <Button variant="gallery" aria-label={`Next item in ${label}`} disabled={position.atEnd} onClick={() => step(1)}>
            <ChevronRight size={18} aria-hidden="true" focusable="false" />
          </Button>
        </div>
      )}
    </div>
  );
}
