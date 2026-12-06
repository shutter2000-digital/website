"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { GalleryPhotos } from "@/content/media";
import { MediaSlot } from "./media-slot";
import styles from "./photo-dialog.module.css";

export function PhotoDialog({ title, photos, startIndex, opener, onClose }: {
  title: string;
  photos: GalleryPhotos;
  startIndex: number;
  opener: HTMLButtonElement;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const photo = photos[index];
  const multiple = photos.length > 1;

  useLayoutEffect(() => {
    if (dialog.current?.open) return;
    opener.focus({ preventScroll: true });
    dialog.current?.showModal();
    closeButton.current?.focus({ preventScroll: true });
  }, [opener]);

  useLayoutEffect(() => {
    const strip = thumbnails.current;
    const current = strip?.children[index];
    if (!strip || !(current instanceof HTMLButtonElement)) return;

    if (strip.contains(document.activeElement)) current.focus({ preventScroll: true });
    const stripBounds = strip.getBoundingClientRect();
    const currentBounds = current.getBoundingClientRect();
    if (currentBounds.left < stripBounds.left) strip.scrollLeft += currentBounds.left - stripBounds.left - 4;
    if (currentBounds.right > stripBounds.right) strip.scrollLeft += currentBounds.right - stripBounds.right + 4;
  }, [index]);

  function step(direction: -1 | 1) {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={() => {
        if (!dialog.current?.open) {
          if (opener.isConnected) opener.focus({ preventScroll: true });
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (!multiple || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <header className={styles.header}>
        <h2 id={titleId}>{title}</h2>
        <Button ref={closeButton} onClick={() => dialog.current?.close()}>Close</Button>
      </header>
      <div className={styles.stage}>
        <MediaSlot image={photo.image} label="Photo placeholder" exposePlaceholder sizes="(min-width: 55rem) 49rem, 94vw" fit="contain" className={styles.image} />
        {multiple && <>
          <Button size="icon" className={styles.previous} aria-label="Previous image" onClick={() => step(-1)}>
            <ChevronLeft size={18} aria-hidden="true" focusable="false" />
          </Button>
          <Button size="icon" className={styles.next} aria-label="Next image" onClick={() => step(1)}>
            <ChevronRight size={18} aria-hidden="true" focusable="false" />
          </Button>
        </>}
      </div>
      <p className={styles.caption}>{photo.caption}</p>
      <output className={styles.position} aria-label="Image position">{index + 1} / {photos.length}</output>
      <div ref={thumbnails} className={styles.thumbnails} role="group" aria-label="Choose an image">
        {photos.map(({ caption, image }, position) => (
          <button
            key={position}
            type="button"
            aria-label={`Image ${position + 1}: ${caption}`}
            aria-current={position === index ? "true" : undefined}
            onClick={() => setIndex(position)}
          >
            <MediaSlot image={image && { ...image, alt: "" }} label={String(position + 1)} sizes="72px" />
          </button>
        ))}
      </div>
    </dialog>
  );
}
