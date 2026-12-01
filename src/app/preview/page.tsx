import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preview guide",
};

export default function PreviewPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          About this preview
        </h1>
        <p className="mt-4 leading-relaxed text-muted sm:text-lg">
          Try both navigation links and use Tab to move through the page. The first Tab reveals the shortcut to the main content.
        </p>
        <section className="mt-8 rounded-xl border border-line bg-panel p-5 sm:p-7">
          <h2 className="text-xl font-semibold tracking-tight">Company review</h2>
          <p className="mt-2 leading-relaxed text-muted">
            Product information, imagery, and enquiry handling are pending company approval.
          </p>
        </section>
      </div>
    </div>
  );
}
