import { ImageResponse } from "next/og";
import type { OgImageContent } from "@/app/lib/site-metadata";

export const OG_SIZE = {
  width: 1200,
  height: 630
} as const;

// The site's own faces, bundled with the app: Archivo at its narrow heavy cut for titles,
// Archivo regular for text, and Ephesis for his signature.
const ASSETS = {
  title: new URL("./og-assets/archivo-title.ttf", import.meta.url),
  text: new URL("./og-assets/archivo-text.ttf", import.meta.url),
  wordmark: new URL("./og-assets/ephesis.ttf", import.meta.url),
  portrait: new URL("./og-assets/portrait.jpg", import.meta.url)
} as const;

const load = (url: URL) => fetch(url).then((response) => response.arrayBuffer());

function toDataUrl(buffer: ArrayBuffer) {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return `data:image/jpeg;base64,${btoa(binary)}`;
}

export async function createOgImageResponse(content: OgImageContent) {
  const [titleFont, textFont, wordmarkFont, portrait] = await Promise.all([
    load(ASSETS.title),
    load(ASSETS.text),
    load(ASSETS.wordmark),
    load(ASSETS.portrait)
  ]);
  const long = content.title.length > 24;

  return new ImageResponse(
    (
      <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", background: "#000", color: "#fff" }}>
        {/* The still, on the right, fading into black */}
        <img
          src={toDataUrl(portrait)}
          alt=""
          width={680}
          height={630}
          style={{ position: "absolute", top: 0, right: 0, width: 680, height: 630, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, #000 0%, #000 44%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0) 80%)"
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "56px 72px 64px"
          }}
        >
          <div style={{ display: "flex", fontFamily: "Ephesis", fontSize: 46, lineHeight: 1 }}>Dr Tochukwu MacFoy</div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Archivo Title",
                fontSize: long ? 84 : 112,
                lineHeight: 0.88,
                textTransform: "uppercase",
                maxWidth: 760
              }}
            >
              {content.title}
            </div>
            {content.subtitle ? (
              <div
                style={{
                  display: "flex",
                  fontFamily: "Archivo",
                  fontSize: 28,
                  lineHeight: 1.35,
                  color: "rgba(255,255,255,0.8)",
                  maxWidth: 640
                }}
              >
                {content.subtitle}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Archivo Title", data: titleFont, style: "normal", weight: 800 },
        { name: "Archivo", data: textFont, style: "normal", weight: 400 },
        { name: "Ephesis", data: wordmarkFont, style: "normal", weight: 400 }
      ]
    }
  );
}

export const ogImageRouteConfig = {
  size: OG_SIZE,
  contentType: "image/png" as const
};
