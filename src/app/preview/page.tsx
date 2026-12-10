import type { Metadata } from "next";
import { noIndex } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Preview guide",
  robots: noIndex,
};

export default function PreviewPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          About this preview
        </h1>
        <p className="mt-4 leading-relaxed text-preview-muted-foreground sm:text-lg">
          Use the Home link to return to the homepage. The first Tab reveals the shortcut to the main content.
        </p>
        <section className="mt-8 rounded-xl border border-preview-border bg-preview-panel text-preview-panel-foreground p-5 sm:p-7">
          <h2 className="text-xl font-semibold tracking-tight">Company review</h2>
          <p className="mt-2 leading-relaxed text-preview-muted-foreground">
            Product information, imagery, and enquiry handling are pending company approval.
          </p>
        </section>
      </div>
    </div>
  );
}
