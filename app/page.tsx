import Link from "next/link";
import Reviews from "@/components/Reviews";
import Finale from "@/components/home/Finale";
import Hero from "@/components/home/Hero";
import NowShowing from "@/components/home/NowShowing";
import { Counter, MaskImage, Reveal, ScrollWords, SplitWords } from "@/components/motion";

const figures = [
  { to: 3000, suffix: "+", label: "people at Energize Fest, Lagos" },
  { to: 60, suffix: "+", label: "Budweiser episodes produced at Dentsu" },
  { to: 5, suffix: "", label: "nations in the NEXT competition" }
] as const;

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* The story in one screen: portrait, logline and the figures */}
      <section aria-labelledby="story-heading" className="grid bg-black md:min-h-[100svh] md:grid-cols-12">
        <MaskImage
          src="/images/dr-foy-1.png"
          alt="Dr. Foy in profile, smiling, in a patterned agbada"
          sizes="(max-width: 767px) 100vw, 42vw"
          position="40% 30%"
          className="h-[56svh] md:col-span-5 md:h-auto"
        />
        <div className="gutter flex flex-col justify-center py-14 md:col-span-7 md:py-24 lg:px-[clamp(3rem,6vw,7rem)]">
          <h2 id="story-heading" className="sr-only">
            His story
          </h2>
          <ScrollWords
            text="He didn't leave medicine to chase entertainment. He brought the discipline of medicine into building something that lasts."
            className="font-serif text-[clamp(2rem,3.6vw,3.75rem)] leading-[1.08]"
          />

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/20 pt-8 md:gap-8">
            {figures.map((figure, i) => (
              <Reveal key={figure.label} delay={i * 0.08} y={24} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-[0.8125rem] leading-snug text-white/60 md:text-[0.9375rem]">{figure.label}</dt>
                <dd className="title text-[clamp(2.75rem,6vw,5.75rem)]">
                  <Counter to={figure.to} suffix={figure.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.2}>
            <Link href="/about" className="btn btn-ghost mt-12">
              Read his story
            </Link>
          </Reveal>
        </div>
      </section>

      <NowShowing />

      {/* Press, as the quotes on a poster */}
      <section aria-labelledby="press-heading" className="bg-white py-20 text-black md:py-24">
        <div className="gutter mb-10 flex flex-col gap-4 md:mb-6 md:flex-row md:items-end md:justify-between">
          <SplitWords as="h2" id="press-heading" text="What the press says" className="title text-[clamp(3.25rem,8vw,7.5rem)]" />
          <Link href="/press" className="line-link self-start text-[0.9375rem] font-semibold md:self-auto">
            Visit the press room
          </Link>
        </div>
        <Reviews />
      </section>

      <Finale />
    </main>
  );
}
