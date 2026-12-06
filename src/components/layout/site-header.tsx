"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { products, services } from "@/content/site-navigation";
import styles from "./site-shell.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeOutsideMenu(event: MouseEvent) {
      if (!(event.target instanceof Node)) return;

      for (const disclosure of navigation.current?.querySelectorAll("details[open]") ?? []) {
        if (!disclosure.contains(event.target)) disclosure.removeAttribute("open");
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (!navigation.current?.contains(document.activeElement) && document.activeElement !== menuButton.current) return;

      const disclosure = navigation.current?.querySelector("details[open]");
      if (disclosure) {
        disclosure.removeAttribute("open");
        disclosure.querySelector("summary")?.focus();
      } else if (expanded && menuButton.current?.getClientRects().length) {
        setExpanded(false);
        menuButton.current.focus();
      }
    }

    document.addEventListener("click", closeOutsideMenu);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOutsideMenu);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [expanded]);

  function closeNavigation() {
    setExpanded(false);
    navigation.current?.querySelectorAll("details[open]").forEach((details) => details.removeAttribute("open"));
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link className={styles.logo} href="/" onClick={closeNavigation}>
          <strong>Shutter 2000</strong>
          <small>Website development preview</small>
        </Link>
        <button
          ref={menuButton}
          className={styles.menuButton}
          type="button"
          aria-controls="site-navigation"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          Menu
        </button>
        <nav
          ref={navigation}
          id="site-navigation"
          className={styles.navigation}
          data-expanded={expanded}
          aria-label="Main navigation"
        >
          <ul>
            <li>
              <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={closeNavigation}>
                Home
              </Link>
            </li>
            <li><Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={closeNavigation}>About Us</Link></li>
            <li>
              <details>
                <summary>Services<ChevronDown size={16} aria-hidden="true" focusable="false" /></summary>
                <ul className={styles.submenu}>
                  {services.map(({ id, title, href }) => (
                    <li key={id}>
                      <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeNavigation}>{title}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            <li>
              <details>
                <summary>Products<ChevronDown size={16} aria-hidden="true" focusable="false" /></summary>
                <ul className={styles.submenu}>
                  {products.map(({ id, title, href }) => (
                    <li key={id}>
                      <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeNavigation}>{title}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            <li><Link href="/projects" aria-current={pathname === "/projects" ? "page" : undefined} onClick={closeNavigation}>Projects</Link></li>
            <li><Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={closeNavigation}>Contact Us</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
