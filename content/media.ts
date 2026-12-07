export type FieldStoryItem = {
  source: string;
  dateline: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  alt: string;
};

export type ConversationItem = {
  label: string;
  href: string;
  type: string;
};

export const featuredFieldStories: FieldStoryItem[] = [
  {
    source: "Field visit / Anduril",
    dateline: "COSTA MESA, CA · AUTONOMY & DEFENSE · GEOFF WOO, JAKE PAUL",
    title: "Inside Anduril with Palmer Luckey",
    description:
      "On the ground in Costa Mesa with Palmer Luckey—examining autonomous defense systems, software-defined manufacturing, and how modern hardware companies scale at speed.",
    href: "https://www.youtube.com/watch?v=pLgkMr4axwo",
    imageSrc: "/media/anduril-palmer-luckey.jpg",
    alt: "Geoff Woo, Palmer Luckey, and Jake Paul at Anduril.",
  },
  {
    source: "Field visit / General Matter",
    dateline: "PADUCAH, KY · POWER & FUEL · JAKE PAUL",
    title: "Inside General Matter with Jake Paul",
    description:
      "On site in Paducah, Kentucky, where General Matter is rebuilding domestic uranium enrichment—bringing public visibility to one of America’s most consequential energy chokepoints.",
    href: "https://www.youtube.com/watch?v=fiIvF-1RqBQ",
    imageSrc: "/media/general-matter-jake-paul-thumbnail.jpg",
    alt: "Official thumbnail for Jake Paul's General Matter visit, showing Jake with a radiation detector.",
  },
  {
    source: "Field visit / Washington, D.C.",
    dateline: "WASHINGTON, D.C. · POLICY & INDUSTRIAL CAPACITY · GEOFF WOO, JAKE PAUL, LOGAN PAUL",
    title: "Geoff Woo, Jake & Logan Paul visit the Pentagon",
    description:
      "In Washington, D.C. at the Pentagon and Treasury—advocating for defense-tech founders, domestic industrial capacity, and faster adoption of frontier American hardware.",
    href: "https://www.youtube.com/watch?v=ZTV0Ugo4-Ac",
    imageSrc: "/media/pentagon-geoff-jake-logan.jpg",
    alt: "Geoff Woo, Jake Paul, and Logan Paul in the Pentagon visit video thumbnail.",
  },
  {
    source: "Field visit / El Segundo",
    dateline: "EL SEGUNDO, CA · HARD TECH · JAKE PAUL, GEOFF WOO",
    title: "Jake Paul & Geoff Woo visit El Segundo",
    description:
      "Inside the factories and garages of El Segundo’s hard-tech builders—meeting robotics, aerospace, and defense founders building physical systems from scratch.",
    href: "https://www.youtube.com/watch?v=DhVwnSa31WM&t=4s",
    imageSrc: "/media/el-segundo-jake-geoff.jpg",
    alt: "Jake Paul and Geoff Woo visit hardware startups in El Segundo.",
  },
  {
    source: "Anti Fund / Silicon Valley",
    dateline: "SILICON VALLEY, CA · AI NETWORK · GEOFF WOO, LOGAN PAUL",
    title: "48 hours with Anti Fund",
    description:
      "Across Silicon Valley with Sam Altman, Sequoia, and Anti Fund founders—showing how our network connects early builders with the leaders shaping AI.",
    href: "https://www.youtube.com/watch?v=4ND2P-HydlM",
    imageSrc: "/media/48-hours-anti-fund.jpg",
    alt: "Geoff Woo and Logan Paul in Silicon Valley.",
  },
];

export const featuredConversations: ConversationItem[] = [
  {
    label: "Jake Paul & Geoff Woo on The a16z Show",
    href: "https://www.youtube.com/watch?v=yfafpyhB-8E",
    type: "Watch",
  },
  {
    label: "20VC: Jake Paul & Geoff Woo on attention as an investing edge",
    href: "https://www.youtube.com/watch?v=rWn3KgO9Dvk",
    type: "Watch",
  },
];

export const archiveConversations: ConversationItem[] = [
  {
    label: "The Pomp Podcast: Geoff Woo on AI choke points and defense",
    href: "https://www.youtube.com/watch?v=jjf-GBgkTIk",
    type: "Watch",
  },
  {
    label: "Trailblazers with Erica Wenger: Geoff Woo on building Anti Fund",
    href: "https://podcasts.apple.com/us/podcast/geoff-woo-the-ugly-truth-about-venture-capital/id1562612842?i=1000777712667",
    type: "Listen",
  },
  {
    label: "Anti Fund Summit",
    href: "https://www.youtube.com/watch?v=BWx8F_YgVt4",
    type: "Watch",
  },
  {
    label: "Another look at Anti Fund Summit",
    href: "https://www.youtube.com/watch?v=PIH2C-dLLUc",
    type: "Watch",
  },
  {
    label: "The Profile: Jake and Logan Paul's investment plan",
    href: "https://www.readtheprofile.com/p/jake-paul-logan-paul-billionaire-plan-investment",
    type: "Read",
  },
];
