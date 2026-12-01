import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-16">
      <section className="rounded-2xl border border-line bg-panel px-5 py-9 sm:px-12 sm:py-14 lg:px-16 lg:py-20">
        <h1 className="max-w-[18ch] text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Website development preview
        </h1>
        <p className="mt-4 max-w-lg leading-relaxed text-muted sm:text-lg">
          Use this prototype to review the layout, navigation, and keyboard access.
        </p>
        <Link
          href="/preview"
          className="mt-7 inline-flex min-h-11 items-center rounded-lg bg-accent px-4 py-2.5 font-semibold text-on-accent hover:bg-accent-hover"
        >
          Read the preview guide
        </Link>
      </section>
    </div>
  );
}
