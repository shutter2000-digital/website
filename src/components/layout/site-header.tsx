"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { companyLogo } from "@/content/company-content";
import { products, services } from "@/content/site-navigation";
import { ButtonLink } from "@/components/ui/button";
import styles from "./site-shell.module.css";

const dropdowns = [
  { label: "Services", links: services },
  { label: "Products", links: products },
] as const;

const desktopNavigation = "(min-width: 48rem)";

type Disclosure = { label: (typeof dropdowns)[number]["label"]; trigger: "hover" | "press" };

export function SiteHeader() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [disclosure, setDisclosure] = useState<Disclosure | null>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    const syncScroll = () => setScrolled(window.scrollY > 0);
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("pageshow", syncScroll);
    return () => {
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("pageshow", syncScroll);
    };
  }, []);

  useEffect(() => {
    function closeOutsideMenu(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      if (!navigation.current?.contains(event.target) || !event.target.closest("details")) {
        setDisclosure(null);
      }
      if (expanded && !header.current?.contains(event.target)) setExpanded(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      const openDetails = navigation.current?.querySelector("details[open]");
      if (openDetails) {
        setDisclosure(null);
        if (openDetails.contains(document.activeElement)) openDetails.querySelector("summary")?.focus();
      } else if (expanded && header.current?.contains(document.activeElement) && menuButton.current?.getClientRects().length) {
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
    setDisclosure(null);
  }

  const contactAction = (
    <ButtonLink
      className={styles.contactAction}
      variant="primary"
      href="/contact"
      aria-current={pathname === "/contact" ? "page" : undefined}
      onClick={closeNavigation}
    >
      Contact Us
    </ButtonLink>
  );

  return (
    <header
      ref={header}
      className={styles.header}
      data-scrolled={scrolled}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeNavigation();
      }}
    >
      <div className={styles.headerInner}>
        <div className={styles.logo}>
          <Link href="/" aria-label="Shutter 2000 Plus home" onClick={closeNavigation}>
            <Image {...companyLogo} loading="eager" unoptimized />
          </Link>
          <small>Website development preview</small>
        </div>
        <div className={styles.mobileActions}>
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
          {contactAction}
        </div>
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
            {dropdowns.map(({ label, links }) => (
              <li key={label}>
                <details
                  open={disclosure?.label === label}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse" || !window.matchMedia(desktopNavigation).matches) return;
                    if (document.activeElement?.matches("details a:focus-visible") && !event.currentTarget.contains(document.activeElement)) return;
                    setDisclosure((current) => current?.label === label ? current : { label, trigger: "hover" });
                  }}
                  onPointerLeave={(event) => {
                    if (event.currentTarget.contains(document.activeElement)) return;
                    setDisclosure((current) => current?.label === label && current.trigger === "hover" ? null : current);
                  }}
                  onBlur={(event) => {
                    // Inline menus move the next trigger when they close. Let its click close them.
                    if (!window.matchMedia(desktopNavigation).matches) return;
                    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                      setDisclosure((current) => current?.label === label ? null : current);
                    }
                  }}
                >
                  <summary onClick={(event) => {
                    event.preventDefault();
                    setDisclosure((current) => current?.label === label && current.trigger === "press" ? null : { label, trigger: "press" });
                  }}>
                    {label}<ChevronDown size={16} aria-hidden="true" focusable="false" />
                  </summary>
                  <ul className={styles.submenu}>
                    {links.map(({ id, title, href }) => (
                      <li key={id}>
                        <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeNavigation}>{title}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
            <li><Link href="/projects" aria-current={pathname === "/projects" ? "page" : undefined} onClick={closeNavigation}>Projects</Link></li>
            <li className={styles.desktopContact}>{contactAction}</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
