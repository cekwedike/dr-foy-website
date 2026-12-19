import Link from "next/link";
import { aboutNarrative, advisoryRoles, careerPath } from "@/app/data/siteContent";
import ChapterViewer, { type Chapter } from "@/components/ChapterViewer";
import { Reveal, ScrollWords, SplitWords } from "@/components/motion";
import PageHero from "@/components/motion/PageHero";

const actImages = [
  { image: "/images/foy.jpg", imagePosition: "50% 22%", alt: "Dr. Foy in a dark suit, hands clasped, looking at the camera" },
  { image: "/images/foy-3.jpg", imagePosition: "50% 25%", alt: "Dr. Foy smiling, arms folded, against white smoke" },
  { image: "/images/foy-the-energetic.jpg", imagePosition: "50% 18%", alt: "Dr. Foy seated in a dark suit, arms resting on a chair" },
  { image: "/images/dr-foy.jpg", imagePosition: "50% 22%", alt: "Dr. Foy laughing, leaning on a table" },
  { image: "/images/energize-foy.jpg", imagePosition: "50% 20%", alt: "Dr. Foy dancing in a patterned agbada" }
];

const acts: Chapter[] = careerPath.map((stage, i) => ({
  key: stage.stage,
  tab: stage.stage,
  ...actImages[i],
  content: (
    <div>
      <h3 className="title text-[clamp(3.25rem,6.5vw,6.5rem)]">{stage.stage}</h3>
      <p className="mt-4 text-[clamp(1.2rem,1.6vw,1.5rem)] leading-snug text-white/90">{stage.detail}</p>
    </div>
  )
}));

export default function AboutPage() {
  const conviction = aboutNarrative[aboutNarrative.length - 1];

  return (
    <main>
      <PageHero
        image="/images/foy-the-great.png"
        alt="Dr. Tochukwu Macfoy seated in a dark suit, resting his chin on his hand"
        position="60% 25%"
        title="Still a doctor."
        voice="Now building culture infrastructure."
      />

      <section aria-label="His story, in five acts" className="bg-black">
        <ChapterViewer
          label="Five acts"
          chapters={acts}
          heading={
            <SplitWords
              as="h2"
              text="From medicine to movement"
              className="title text-[clamp(2.5rem,4vw,4rem)]"
            />
          }
        />
      </section>

      {/* Conviction and roles, side by side */}
      <section
        aria-labelledby="serves-heading"
        className="grid gap-16 bg-white py-20 text-black md:min-h-[80svh] md:grid-cols-12 md:items-center md:gap-10 md:py-24"
      >
        <div className="gutter md:col-span-6 md:pr-0">
          <ScrollWords text={conviction} className="font-serif text-[clamp(2.25rem,4.4vw,4.5rem)] leading-[1.05]" />
          <Reveal delay={0.1}>
            <Link href="/contact" className="btn btn-dark mt-10">
              Book Dr. Foy
            </Link>
          </Reveal>
        </div>

        <div className="gutter md:col-span-6 md:pl-0">
          <SplitWords as="h2" id="serves-heading" text="Where he serves" className="title text-[clamp(3rem,6vw,6rem)]" />
          <ul className="mt-8 border-t border-black">
            {advisoryRoles.map((item, i) => (
              <li key={item.org}>
                <Reveal delay={i * 0.05} y={16}>
                  <div className="flex items-baseline justify-between gap-6 border-b border-black/15 py-4 transition-[padding] duration-300 ease-settle hover:pl-3">
                    <span className="title text-[clamp(1.75rem,2.8vw,2.6rem)]">{item.org}</span>
                    <span className="text-right text-base text-black/60">{item.role}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
