import Image from "next/image";
import type { HomeImage } from "@/content/home-content";
import styles from "./home.module.css";

export function HomeMedia({
  image,
  label,
  className,
  sizes,
  fit = "cover",
  preload = false,
}: {
  image?: HomeImage;
  label?: string;
  className: string;
  sizes: string;
  fit?: "cover" | "contain";
  preload?: boolean;
}) {
  return (
    <div
      className={`${styles.media} ${className}`}
      data-placeholder={image === undefined}
      aria-hidden={image === undefined ? true : undefined}
    >
      {image ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} preload={preload} className={fit === "contain" ? styles.containImage : styles.coverImage} />
      ) : label && <span>{label}</span>}
    </div>
  );
}
