import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./button.module.css";

type ActionVariant = "primary" | "outline";
type ButtonVariant = ActionVariant | "gallery";

function buttonClassName(variant: ButtonVariant, size: "default" | "icon", className?: string) {
  return [styles[variant], variant === "gallery" ? "" : styles.button,
    size === "icon" ? styles.icon : "", className].filter(Boolean).join(" ");
}

export function Button({ variant = "outline", size = "default", className, type = "button", ...props }:
  ComponentProps<"button"> & { variant?: ButtonVariant; size?: "default" | "icon" }) {
  return <button type={type} className={buttonClassName(variant, size, className)} {...props} />;
}

export function ButtonLink({ variant = "outline", className, href, ...props }:
  ComponentProps<"a"> & { href: string; variant?: ActionVariant }) {
  const classes = buttonClassName(variant, "default", className);
  if (href.startsWith("#")) {
    return <a href={href} className={classes} {...props} />;
  }

  return <Link href={href} className={classes} {...props} />;
}
