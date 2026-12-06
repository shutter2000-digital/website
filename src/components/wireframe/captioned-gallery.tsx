"use client";

import { Expand } from "lucide-react";
import { useState } from "react";
import type { GalleryPhoto, GalleryPhotos } from "@/content/media";
import { MediaSlot } from "./media-slot";
import { PhotoDialog } from "./photo-dialog";
import { ScrollGallery } from "./scroll-gallery";
import styles from "./captioned-gallery.module.css";

export function CaptionedGallery({ title, photos }: { title: string; photos: GalleryPhotos }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selection, setSelection] = useState<{ index: number; opener: HTMLButtonElement }>();

  function photoFigure({ caption, image }: GalleryPhoto, index: number) {
    return (
      <figure>
        <button
          className={styles.zoom}
          type="button"
          aria-haspopup="dialog"
          aria-label={`Enlarge photo ${index + 1} of ${photos.length} – ${caption}`}
          tabIndex={index === currentIndex ? 0 : -1}
          onClick={(event) => setSelection({ index, opener: event.currentTarget })}
        >
          <MediaSlot
            image={image}
            label={photos.length === 1 ? "Photo placeholder" : `Photo placeholder ${index + 1}`}
            sizes="(min-width: 80rem) 35rem, (min-width: 48rem) 46vw, 92vw"
          />
          <span className={styles.icon}><Expand size={16} aria-hidden="true" focusable="false" /></span>
        </button>
        <figcaption className={styles.caption}>{caption}</figcaption>
      </figure>
    );
  }

  return (
    <>
      {photos.length === 1 ? photoFigure(photos[0], 0) : (
        <ScrollGallery label={title} className={styles.gallery} onIndexChange={setCurrentIndex}>
          {photos.map((photo, index) => (
            <li key={index} aria-hidden={index !== currentIndex || undefined}>{photoFigure(photo, index)}</li>
          ))}
        </ScrollGallery>
      )}
      {selection && (
        <PhotoDialog title={title} photos={photos} startIndex={selection.index} opener={selection.opener} onClose={() => setSelection(undefined)} />
      )}
    </>
  );
}
