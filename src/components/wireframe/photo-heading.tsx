import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./photo-heading.module.css";

export function PhotoHeading({ title, description, image, id, level, focus, children }: {
  title: string;
  description: string;
  image: string;
  id: string;
  level: "h1" | "h2";
  focus?: `${number}%`;
  children?: ReactNode;
}) {
  const Heading = level;
  const directory = level === "h2";

  return (
    <div className={`${styles.photo} ${directory ? styles.directory : styles.masthead}`}>
      <div className={styles.media}>
        <Image
          src={image}
          alt=""
          fill
          sizes={directory ? "(max-width: 42rem) 42rem, 100vw" : "(max-width: 60rem) 60rem, 100vw"}
          preload={!directory}
          style={focus && { objectPosition: `${focus} center` }}
        />
      </div>
      <div className={styles.copy}>
        <Heading id={id} className={styles.title}>{title}</Heading>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}
