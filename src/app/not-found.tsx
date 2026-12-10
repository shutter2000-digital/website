import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
      <div className="max-w-xl border border-preview-border bg-preview-panel p-6 text-preview-panel-foreground sm:p-8">
        <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 leading-relaxed text-preview-muted-foreground">
          This route is unavailable in the development preview.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            className="inline-flex min-h-11 items-center font-semibold text-preview-link underline underline-offset-4"
            href="/"
          >
            Back to home
          </Link>
          <Link
            className="inline-flex min-h-11 items-center font-semibold text-preview-link underline underline-offset-4"
            href="/projects"
          >
            View projects
          </Link>
        </div>
      </div>
    </div>
  );
}
