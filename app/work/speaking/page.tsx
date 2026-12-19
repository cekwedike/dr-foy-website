import WorkPageLayout from "@/components/WorkPageLayout";

export default function SpeakingPage() {
  return (
    <WorkPageLayout
      slug="speaking"
      heroImage="/images/foy-3.jpg"
      heroImagePosition="50% 25%"
      heroImageAlt="Dr. Foy smiling, arms folded, against white smoke"
      title="Speaking & Advisory"
      subtitle="Strategy conversations at the edge of culture, media, and systems."
      cta={{ href: "/contact?inquiry=speaking", label: "Book Dr. Foy for your event" }}
      body={
        <div className="space-y-6">
          <p>
            Dr. Foy&apos;s speaking and advisory work focuses on one theme: how African creativity
            scales when structure meets vision.
          </p>
          <p>
            Public interviews and profile sources reference his contributions across strategy,
            communications, and ecosystem-building, including work connected to Elevate Africa
            and Woodhall Capital.
          </p>
          <p>
            His perspective is shaped by medicine, media operations, and live creative execution,
            making his sessions practical for founders, artists, and institutions.
          </p>
        </div>
      }
    />
  );
}
