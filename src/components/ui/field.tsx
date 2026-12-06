import type { ComponentProps } from "react";
import styles from "./field.module.css";

export function FieldLabel({ className, ...props }: ComponentProps<"label">) {
  return <label className={className ? `${styles.label} ${className}` : styles.label} {...props} />;
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={className ? `${styles.control} ${className}` : styles.control} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={[styles.control, styles.textarea, className].filter(Boolean).join(" ")} {...props} />;
}

export function FieldHint(props: ComponentProps<"p">) {
  return <p {...props} className={styles.hint} />;
}

export function FieldError(props: ComponentProps<"p">) {
  return <p {...props} className={styles.error} />;
}
