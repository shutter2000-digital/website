import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-16">
      <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 text-preview-muted-foreground">This route is unavailable in the development preview.</p>
      <Link
        className="mt-4 inline-flex min-h-11 items-center rounded-sm font-semibold text-preview-link underline underline-offset-4"
        href="/"
      >
        Back to home
      </Link>
    </div>
  );
}
