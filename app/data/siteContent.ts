export const homeContent = {
  title: "Dr. Tochukwu Macfoy",
  subtitle:
    "Medicine trained him. Culture called him.",
  cta: {
    label: "Book Dr. Foy",
    href: "/contact"
  }
} as const;

export const aboutHighlights = [
  {
    label: "Physician foundation",
    value: "Medical Doctor",
    detail: "Profiles and interviews consistently describe Dr. Foy as a physician."
  },
  {
    label: "Global distribution",
    value: "Orchard × Sony",
    detail: "Energize Music's Orchard alliance was publicly reported in 2024."
  },
  {
    label: "Movement scale",
    value: "3,000+ gathered",
    detail: "The Sun reported over 3,000 attendees at Energize Fest."
  }
] as const;

export const aboutNarrative = [
  "Dr. Tochukwu Macfoy studied medicine at Igbinedion University, Okada and practiced at the Military Hospital in Yaba, Lagos. But even then, his mind was on media.",
  "He left clinical practice to work in television, hosting shows and producing content at Cool TV, now known as Wazobia TV. He then moved to Viacom Nigeria, now Paramount Africa, where he served as Communications, Partnership, and Special Projects Lead. There, he secured distribution deals for Comedy Central in West Africa and ran campaigns for Airtel, MasterCard, and Access Bank across sub-Saharan Africa.",
  "He later led content strategy at Dentsu Nigeria, producing over 60 episodes of a Budweiser football series and landing a produced show on Netflix.",
  "In 2024, Energize Music entered a strategic alliance with The Orchard, a Sony Music subsidiary, expanding its global distribution reach. Lanre Masha, Director of African Operations at The Orchard, described the partnership as a direct response to Energize's track record in Christian and family music.",
  "Dr. Foy's conviction is simple: African faith-rooted creativity deserves serious infrastructure. He is building it."
] as const;

export const homeAboutTeaserNarrative = [
  "Dr. Tochukwu Macfoy trained as a medical doctor at Igbinedion University. Then he walked into media and never looked back.",
  "Today he runs Energize Central, a creative ecosystem built around faith-rooted music, large-scale live events, and community infrastructure for African creatives. Before Energize, he led partnerships at Viacom Nigeria and served as Content Director at Dentsu Nigeria. He has produced a show on Netflix and executed campaigns for Coca-Cola, Airtel, and MasterCard across sub-Saharan Africa.",
  "He didn't leave medicine to chase entertainment. He brought the discipline of medicine into building something that lasts."
] as const;

export const timeline = [
  {
    year: "Clinical Years",
    title: "Medical practice foundation",
    detail:
      "Public profile sources reference his medical training and practice history, including work in Lagos."
  },
  {
    year: "Media Transition",
    title: "Broadcast and content leadership",
    detail:
      "Profile and interview materials describe early work in TV/content and later responsibilities within major media networks."
  },
  {
    year: "Strategic Leadership",
    title: "Creative strategy across major brands",
    detail:
      "BusinessDay and profile sources reference senior strategy and communications experience spanning global brand-facing work."
  },
  {
    year: "Current Era",
    title: "Energize Central ecosystem",
    detail:
      "Founder leadership across Energize Music, Energize Fest, and Energize Central Media with a faith-rooted creative mission."
  }
] as const;

export const workItems = [
  {
    slug: "energize-music",
    title: "Energize Music",
    subtitle: "Faith-rooted music with global distribution intent.",
    image: "/images/foy-the-energetic.jpg",
    body: [
      "Guardian and industry coverage describe Energize Music as a Lagos-based creative hub with ambitions beyond a traditional label model.",
      "A key milestone was the alliance with The Orchard (Sony Music subsidiary), reported in 2024."
    ]
  },
  {
    slug: "energize-fest",
    title: "Energize Fest",
    subtitle: "Where faith, family, and culture gather at scale.",
    image: "/images/foy-1.jpg",
    body: [
      "The Sun reported over 3,000 attendees and framed the festival as a major family-focused December event format.",
      "The event platform presents a clean, community-centered alternative in Lagos' festive season."
    ]
  },
  {
    slug: "same-energy",
    title: "Same Energy Global",
    subtitle:
      "A movement for visionary creatives who want to build in Christian entertainment, not just perform in it.",
    image: "/images/dr-foy.jpg",
    body: [
      "Positioned as a values-led creative community layer around the broader Energize ecosystem.",
      "Focused on helping creators move from expression to sustainable structure."
    ]
  },
  {
    slug: "speaking",
    title: "Speaking & Advisory",
    subtitle: "Culture, communication, and scalable creative systems.",
    image: "/images/foy-3.jpg",
    body: [
      "BusinessDay notes Dr. Foy's strategic commentary on financing, infrastructure, and operational standards in the creative economy.",
      "Public references also connect him with advisory and storytelling roles in ecosystem-building organizations."
    ]
  }
] as const;

export const homeMovementClosing = {
  title: ["Still early.", "Just beginning."],
  body:
    "The Afrogospel movement is still early. The infrastructure is just beginning, built for faith-rooted creatives who want more than a moment.",
  ctas: [
    { label: "See Energize Fest", href: "/work/energize-fest" },
    { label: "Book Dr. Foy", href: "/contact" }
  ],
  pillars: [
    { label: "Live gatherings", href: "/work/energize-fest" },
    { label: "Global distribution", href: "/work/energize-music" },
    { label: "Creator community", href: "/work/same-energy" }
  ]
} as const;

export const verifiedSources = [
  {
    title: "BusinessDay interview",
    outlet: "BusinessDay",
    href: "https://businessday.ng/interview/article/nigeria-stands-at-the-forefront-of-frontier-of-global-cultural-influence-macfoy/"
  },
  {
    title: "Energize Music × Orchard coverage",
    outlet: "The Guardian Nigeria",
    href: "https://guardian.ng/life/music/energize-music-partnership-orchard/"
  },
  {
    title: "Energize Fest attendance report",
    outlet: "The Sun Nigeria",
    href: "https://thesun.ng/energize-central-becomes-face-of-family-entertainment/"
  },
  {
    title: "Industry digest on Orchard partnership",
    outlet: "TurnTable Charts",
    href: "https://www.turntablecharts.com/magazine/Industry_Digest_July_August_2024/119"
  }
] as const;

/** The five ventures, in the order the site presents them. */
export const ventures = [
  {
    slug: "energize-music",
    title: "Energize Music",
    subtitle: "The record label built to be the label of the future.",
    image: "/images/foy-the-energetic.jpg",
    position: "50% 18%",
    logo: { src: "/images/logos/energize-music.png", width: 612, height: 187 }
  },
  {
    slug: "energize-fest",
    title: "Energize Fest",
    subtitle: "Lagos's biggest faith-centred December gathering.",
    image: "/images/energize-foy.jpg",
    position: "50% 20%",
    logo: { src: "/images/logos/energize-fest.png", width: 676, height: 381 }
  },
  {
    slug: "next",
    title: "NEXT",
    subtitle: "Africa's first pan-African Afrogospel talent competition.",
    image: "/images/foy-1.jpg",
    position: "50% 30%",
    logo: { src: "/images/NEXT%20Logo_White.png", width: 1048, height: 210 }
  },
  {
    slug: "same-energy",
    title: "Same Energy Global",
    subtitle: "An agency built to help people and organisations scale.",
    image: "/images/dr-foy.jpg",
    position: "50% 22%",
    logo: null
  },
  {
    slug: "speaking",
    title: "Speaking & Advisory",
    subtitle: "How African creativity scales when structure meets vision.",
    image: "/images/foy-3.jpg",
    position: "50% 25%",
    logo: null
  }
] as const;

export type Venture = (typeof ventures)[number];

/** Short facts for the home page, each traceable to the narrative above. */
export const inBrief = [
  { term: "Trained in", detail: "Medicine, at Igbinedion University, Okada" },
  { term: "Distribution", detail: "Worldwide, through The Orchard, a Sony Music company" },
  { term: "Largest gathering", detail: "More than 3,000 people at Energize Fest, Lagos" }
] as const;

/** Career path for the About page: a real sequence, drawn as a timeline. */
export const careerPath = [
  {
    stage: "Medicine",
    detail: "Trained at Igbinedion University, Okada. Practised at the Military Hospital, Yaba."
  },
  {
    stage: "Television",
    detail: "Hosted and produced shows at Cool TV, now Wazobia TV."
  },
  {
    stage: "Viacom Nigeria",
    detail: "Led communications, partnerships and special projects. Brought Comedy Central to West Africa."
  },
  {
    stage: "Dentsu Nigeria",
    detail: "Led content strategy. Produced 60+ episodes for Budweiser and a show on Netflix."
  },
  {
    stage: "Energize Central",
    detail: "Founded the ecosystem. Signed the alliance with The Orchard in 2024."
  }
] as const;

export const pressMentions = [
  {
    outlet: "BusinessDay",
    headline: "Nigeria stands at the frontier of global cultural influence",
    excerpt:
      "A deep conversation on why Nigeria's creative economy still lacks the infrastructure to match its global ambition, and what Energize Central is doing to fix that.",
    href: "https://businessday.ng/interview/article/nigeria-stands-at-the-forefront-of-frontier-of-global-cultural-influence-macfoy/"
  },
  {
    outlet: "The Guardian Nigeria",
    headline: "Energize Music enters strategic partnership with Orchard",
    excerpt:
      "The story of Energize Music's 2024 partnership with The Orchard, Sony Music's distribution arm, and what it means for gospel and family music reaching a global audience.",
    href: "https://guardian.ng/life/music/energize-music-partnership-orchard/"
  },
  {
    outlet: "The Sun Nigeria",
    headline: "Energize Central becomes face of family entertainment",
    excerpt:
      "How Energize Fest pulled over 3,000 people and became Lagos's biggest faith-centered December event, headlined by artists like Greatman Takit, Tope Alabi, and Prince Emmanuel.",
    href: "https://thesun.ng/energize-central-becomes-face-of-family-entertainment/"
  },
  {
    outlet: "TurnTable Charts",
    headline: "Industry digest on Energize Music × Orchard",
    excerpt:
      "An industry breakdown of the Energize Music and Orchard deal, including direct quotes from the label's Head of Music on the quality standard every artist is held to.",
    href: "https://www.turntablecharts.com/magazine/Industry_Digest_July_August_2024/119"
  }
] as const;

export const advisoryRoles = [
  { org: "Energize Central", role: "Founder" },
  { org: "Elevate Africa", role: "Chief Storyteller" },
  { org: "Woodhall Capital", role: "Strategic Advisor" },
  { org: "Liberty Creative Circles", role: "African Creative Hub Lead" }
] as const;

export const socialLinks = [
  { label: "Instagram", handle: "@drfoy", href: "https://instagram.com/drfoy" },
  {
    label: "LinkedIn",
    handle: "Tochukwu Macfoy",
    href: "https://www.linkedin.com/in/tochukwu-macfoy-05947b103/"
  },
  { label: "YouTube", handle: "@drfoy", href: "https://www.youtube.com/@drfoy?sub_confirmation=1" }
] as const;
