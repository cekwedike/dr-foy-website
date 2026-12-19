import Link from "next/link";

export default function NotFound() {
  return (
    <main className="gutter flex min-h-[100svh] flex-col items-start justify-end bg-black pb-20 pt-40">
      <p className="text-[clamp(1.25rem,2vw,1.6rem)] text-white/70">This scene didn&apos;t make the cut.</p>
      <h1 className="title mt-3 text-[clamp(4.5rem,13vw,12rem)]">Page not found</h1>
      <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-white/75">
        The link may be old, or the page may have moved. Start again from the home page.
      </p>
      <Link href="/" className="btn btn-light mt-10">
        Go to the home page
      </Link>
    </main>
  );
}
