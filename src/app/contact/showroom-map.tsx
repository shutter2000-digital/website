"use client";

import { useState } from "react";
import styles from "./contact.module.css";

export function ShowroomMap({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={styles.mapFrame} data-loaded={loaded}>
      <iframe
        src={src}
        title="Shutter 2000 Plus showroom on Google Maps"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        onLoad={() => setLoaded(true)}
      />
      {!loaded && <p className={styles.mapLoading} role="status">Loading interactive map…</p>}
    </div>
  );
}
