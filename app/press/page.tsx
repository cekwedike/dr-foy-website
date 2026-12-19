import Link from "next/link";
import Reviews from "@/components/Reviews";
import { Reveal, SplitWords } from "@/components/motion";
import PageHero from "@/components/motion/PageHero";

export default function PressPage() {
  return (
    <main>
      <PageHero
        image="/images/foy-3.jpg"
        alt="Dr. Foy smiling, arms folded, against white smoke"
        position="50% 25%"
        title="Press room"
        voice="What Nigeria's business and culture press has said."
      />

      <section aria-labelledby="coverage-heading" className="bg-white py-20 text-black md:py-24">
        <div className="gutter mb-10 md:mb-6">
          <SplitWords as="h2" id="coverage-heading" text="Coverage" className="title text-[clamp(3.25rem,8vw,7.5rem)]" />
        </div>
        <Reviews />
      </section>

      <section className="gutter flex flex-col gap-8 bg-black py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <SplitWords as="h2" text="Writing about Dr. Foy?" className="title text-[clamp(3rem,7vw,6.5rem)]" />
        <Reveal>
          <Link href="/contact?inquiry=media" className="btn btn-light">
            Request an interview
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
