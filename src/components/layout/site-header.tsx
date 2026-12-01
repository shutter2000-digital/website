import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-3 sm:px-8">
        <p className="text-lg font-semibold tracking-tight">Shutter 2000 Plus</p>
        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-x-4 sm:gap-x-5">
            <li>
              <Link className="inline-flex min-h-11 items-center rounded-sm font-medium underline-offset-4 hover:underline" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="inline-flex min-h-11 items-center rounded-sm font-medium underline-offset-4 hover:underline" href="/preview">
                Preview guide
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
