import Image from "next/image";
import WorkPageLayout from "@/components/WorkPageLayout";
import { GrowBar } from "@/components/motion";

const NEXT_LOGO = "/images/NEXT%20Logo_White.png";

/** The competition narrows in stages; bar width shows how the field narrows. */
const stages = [
  { mark: "Open", width: "100%", detail: "Artists from across Africa submit original music." },
  { mark: "50", width: "62%", detail: "Judges select the top 50." },
  {
    mark: "20",
    width: "40%",
    detail: "The public votes to narrow it to the top 20, who headline block parties across all five nations."
  },
  {
    mark: "10",
    width: "24%",
    detail:
      "The top 10 record the ENERGIZE Afrogospel Album alongside some of the continent's most respected Afrogospel voices."
  },
  { mark: "Oct", width: "8%", detail: "It all lands at a full-scale pan-African album launch concert." }
] as const;

export default function NextPage() {
  return (
    <WorkPageLayout
      slug="next"
      heroImage="/images/foy-1.jpg"
      heroImagePosition="50% 30%"
      heroImageAlt="Dr. Foy seated on a stool by a window, mid-gesture"
      title="NEXT"
      subtitle="New Era Xceptional Talent. Africa's first pan-African Afrogospel talent competition and creative incubator."
      heroTitle={
        <div className="relative aspect-[1048/210] w-[min(100%,30rem)]">
          <Image src={NEXT_LOGO} alt="" fill priority sizes="30rem" className="object-contain object-left" />
        </div>
      }
      cta={{ href: "/book?type=partnership", label: "Partner with NEXT" }}
      body={
        <div className="space-y-6">
          <p>
            Africa has never lacked gifted Afrogospel artists. It has lacked the platform to find
            them, develop them, and release them to the world. NEXT is that platform, presented by
            Energize Music.
          </p>

          <figure className="!my-16 border-y border-white/20 py-10">
            <figcaption className="text-lg font-semibold text-white">How the competition runs</figcaption>
            <ol className="mt-8 space-y-7">
              {stages.map((stage, index) => (
                <li key={stage.mark} className="grid grid-cols-[4.5rem_1fr] items-start gap-x-5 sm:grid-cols-[6rem_1fr]">
                  <span className="title text-[2.5rem] text-white sm:text-[3rem]">{stage.mark}</span>
                  <span className="block pt-1.5">
                    <GrowBar width={stage.width} delay={index * 0.12} className="h-2.5 text-white" />
                    <span className="mt-3 block text-base leading-relaxed">{stage.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </figure>

          <p>
            Every artist who enters also joins the Kingdom Creatives Academy, a long-term creative
            development community built specifically for Afrogospel artists. The competition ends.
            The growth does not.
          </p>
        </div>
      }
    />
  );
}
