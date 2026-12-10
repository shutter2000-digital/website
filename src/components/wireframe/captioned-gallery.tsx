"use client";

import { ZoomIn } from "lucide-react";
import { useState } from "react";
import type { GalleryPhotos } from "@/content/media";
import { MediaSlot } from "./media-slot";
import { PhotoDialog } from "./photo-dialog";
import styles from "./captioned-gallery.module.css";

export function CaptionedGallery({ title, photos }: { title: string; photos: GalleryPhotos }) {
  const [opener, setOpener] = useState<HTMLButtonElement>();
  const { caption, image } = photos[0];

  return (
    <>
      <figure>
        <button
          className={styles.zoom}
          type="button"
          aria-haspopup="dialog"
          aria-label={`Enlarge photo 1 of ${photos.length} – ${caption}`}
          onClick={(event) => setOpener(event.currentTarget)}
        >
          <MediaSlot
            image={image}
            className={styles.cover}
            sizes="(min-width: 80rem) 35rem, (min-width: 48rem) 46vw, 92vw"
          />
          <ZoomIn className={styles.magnifier} size={22} aria-hidden="true" focusable="false" />
        </button>
      </figure>
      {opener && (
        <PhotoDialog title={title} photos={photos} startIndex={0} opener={opener} onClose={() => setOpener(undefined)} />
      )}
    </>
  );
}
