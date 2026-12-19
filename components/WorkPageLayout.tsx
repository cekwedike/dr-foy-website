import Link from "next/link";
import type { ReactNode } from "react";
import { ventures } from "@/app/data/siteContent";
import NowShowing from "@/components/home/NowShowing";
import MoreText from "@/components/MoreText";
import { MaskImage, Reveal, SplitWords } from "@/components/motion";

type WorkPageLayoutProps = {
  slug: (typeof ventures)[number]["slug"];
  title: string;
  subtitle: string;
  heroImage: string;
  heroImagePosition?: string;
  heroImageAlt: string;
  /** Replaces the typeset title, for ventures with their own logotype. */
  heroTitle?: ReactNode;
  body: ReactNode;
  cta?: { href: string; label: string };
};

/**
 * A venture as a split screen: the still holds on one side while the title,
 * synopsis and call to action share the other. Then the rest of the slate.
 */
export default function WorkPageLayout({
  slug,
  title,
  subtitle,
  heroImage,
  heroImagePosition = "50% 20%",
  heroImageAlt,
  heroTitle,
  body,
  cta = { href: "/contact", label: "Book Dr. Foy" }
}: WorkPageLayoutProps) {
  return (
    <main>
      <section className="grid bg-black md:grid-cols-2">
        <div className="relative h-[58svh] min-h-[340px] md:h-auto">
          <div className="h-full md:sticky md:top-0 md:h-[100svh]">
            <MaskImage
              src={heroImage}
              alt={heroImageAlt}
              sizes="(max-width: 767px) 100vw, 50vw"
              position={heroImagePosition}
              priority
              drift={60}
              className="h-full w-full"
            />
          </div>
        </div>

        <div className="gutter flex flex-col justify-center py-14 md:min-h-[100svh] md:py-32 lg:px-[clamp(3rem,6vw,6rem)]">
          {heroTitle ? (
            <>
              <h1 className="sr-only">{title}</h1>
              <Reveal delay={0.6}>{heroTitle}</Reveal>
            </>
          ) : (
            <SplitWords as="h1" text={title} onView={false} delay={0.6} className="title text-[clamp(4rem,8vw,8.5rem)]" />
          )}
          <Reveal delay={0.85} y={20}>
            <p className="mt-6 max-w-[36ch] text-[clamp(1.2rem,1.7vw,1.5rem)] leading-snug text-white/90">
              {subtitle}
            </p>
          </Reveal>

          <Reveal delay={1} y={24}>
            <div className="mt-10 max-w-[60ch] border-t border-white/20 pt-8 text-[1.0625rem] leading-relaxed text-white/75">
              <MoreText>{body}</MoreText>
            </div>
          </Reveal>

          <Reveal delay={1.1} y={20}>
            <Link href={cta.href} className="btn btn-light mt-10">
              {cta.label}
            </Link>
          </Reveal>
        </div>
      </section>

      <NowShowing heading="More from Dr. Foy" exclude={slug} />
    </main>
  );
}
