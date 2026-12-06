import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shutter 2000 Plus website preview",
    template: "%s | Shutter 2000 Plus website preview",
  },
  description: "Development preview of the Shutter 2000 Plus website prototype.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body id="top" className="flex min-h-dvh flex-col bg-preview-background font-sans text-preview-foreground antialiased">
        <a
          className="skip-link rounded-md bg-skip-link px-4 py-3 font-semibold text-skip-link-foreground"
          href="#main-content"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
