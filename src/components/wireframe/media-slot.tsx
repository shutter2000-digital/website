import Image from "next/image";
import type { SiteImage } from "@/content/media";
import styles from "./media-slot.module.css";

export function MediaSlot({
  image, label, className, sizes, fit = "cover", preload = false, exposePlaceholder = false,
}: {
  image?: SiteImage;
  label?: string;
  className?: string;
  sizes: string;
  fit?: "cover" | "contain";
  preload?: boolean;
  exposePlaceholder?: boolean;
}) {
  const showLabel = !image && exposePlaceholder && label;
  return (
    <span
      className={`${styles.media} ${className ?? ""}`}
      data-placeholder={!image}
      aria-hidden={!image && !showLabel ? true : undefined}
      role={showLabel ? "img" : undefined}
      aria-label={showLabel || undefined}
    >
      {image ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} preload={preload} className={fit === "contain" ? styles.contain : styles.cover} />
      ) : label && <span>{label}</span>}
    </span>
  );
}
