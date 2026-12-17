export const PRESS_EMAIL = "media@ethglobal.com";
/** Production application URL. Mockup Apply buttons use APPLY_PATH so reviewers can open the form. */
export const LIVE_APPLICATION = "https://ethconf.com/apply/media";
/** Mockup Apply buttons link here. Production links to https://ethconf.com/apply/media. */
export const APPLY_PATH = "/apply";
export const MEDIA_KIT_URL =
  "https://app.notion.com/p/ethglobal/ETHConf-Media-Kit-433d62f1a412816db8dbfd86808ebfa8?source=copy_link";
export const EVENT_DATE = "June 14–15, 2027";
export const EVENT_CITY = "Javits Center, New York City";
export const TAGLINE = "World's largest institutional Ethereum event";

export const outlets = [
  { name: "The Information", logo: "the-information.png" },
  { name: "Cointelegraph", logo: "cointelegraph.png" },
  { name: "WallStreetBets", logo: "wallstreetbets.png" },
  { name: "The Block", logo: "the-block.png" },
  { name: "Bankless", logo: "bankless.png" },
  { name: "Milk Road", logo: "milk-road.png" },
  { name: "The Defiant", logo: "the-defiant.png" },
  { name: "Boys Club", logo: "boys-club.png" },
  { name: "Coinage", logo: "coinage.svg" },
] as const;

export const stats = [
  { value: "2,500+", label: "Attendees" },
  { value: "800+", label: "Companies" },
  { value: "150+", label: "Speakers" },
  { value: "53%", label: "C-suite attendees" },
  { value: "90%", label: "C-suite speakers" },
  { value: "60+", label: "Countries" },
  { value: "130+", label: "Sessions" },
] as const;

export const reasons = [
  {
    number: "01",
    title: "The room",
    body: "Executives from banks, asset managers, payment companies and policy bodies, alongside Ethereum founders and builders.",
  },
  {
    number: "02",
    title: "The program",
    body: "Mainstage discussions and focused sessions across 130+ sessions, with 150+ speakers. 90% of speakers are C-suite.",
  },
  {
    number: "03",
    title: "The stories",
    body: "Stablecoins and payments, tokenization, DeFi and onchain markets, the Ethereum roadmap, and digital asset policy.",
  },
] as const;

export const receives = [
  "Media pass with full conference access",
  "Access to the media area for interviews and filming",
  "Press updates and the ETHConf media kit",
] as const;

export const themeGroups = [
  {
    title: "Onchain capital markets",
    items: ["Stablecoins & Payments", "DeFi & 24/7 Markets", "Staking & Yield"],
  },
  {
    title: "Protocol & Infrastructure",
    items: ["Ethereum Roadmap", "Agentic Finance", "Privacy & Security"],
  },
  {
    title: "Institutions & Regulation",
    items: ["Banking Modernization", "Tokenization & RWA", "Digital Asset Policy"],
  },
] as const;

export const pastSpeakers = [
  { name: "Stani Kulechov", role: "CEO and Founder, Aave" },
  { name: "Hayden Adams", role: "Founder, Uniswap Labs" },
  {
    name: "Johnna Powell",
    role: "Managing Director and Head of Technology, Research and Innovation, DTCC",
  },
  { name: "Taylor Lindman", role: "Chief Counsel, Crypto Task Force, SEC" },
  { name: "Robbie Mitchnick", role: "Global Head of Digital Assets, BlackRock" },
  { name: "Joe Lubin", role: "CEO, Consensys" },
  { name: "Chris Giancarlo", role: "Former Chairman, CFTC" },
] as const;

export const rules = [
  {
    title: "Active coverage.",
    body: "A media pass is for journalists, podcasters, creators, and media partners actively covering the Ethereum ecosystem.",
  },
  {
    title: "One pass per person.",
    body: "A media pass is tied to the applicant and non-transferable. Additional passes for colleagues from the same outlet are subject to approval.",
  },
  {
    title: "Editorial coverage.",
    body: "A media pass is for editorial coverage, not sponsored or paid content.",
  },
  {
    title: "Embargoes.",
    body: "Any embargoed announcements shared on-site must be respected until the stated release time.",
  },
] as const;

export const steps = [
  {
    number: "01",
    title: "Apply",
    body: "Submit one application for your outlet or channel with links to 3–5 recent pieces.",
  },
  {
    number: "02",
    title: "Review",
    body: "Our team reviews applications and follows up by email (typically 2–4 weeks).",
  },
  {
    number: "03",
    title: "Next steps",
    body: "Approved media attendees receive their media pass details and next steps by email.",
  },
] as const;

export const outletTypes = [
  "Newspaper or magazine",
  "Wire service",
  "TV or radio",
  "Online news site",
  "Newsletter",
  "Podcast",
  "YouTube or video channel",
  "Social media creator",
  "Other",
] as const;

export const coverageFormats = [
  "Written articles",
  "Newsletter",
  "Podcast or audio",
  "Video",
  "Social posts",
  "Photography",
  "Livestream",
] as const;

export const mainPlatforms = [
  "Website",
  "Newsletter",
  "Podcast",
  "YouTube",
  "X",
  "LinkedIn",
  "Instagram",
  "TikTok",
  "Other",
] as const;

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  span: "4" | "5" | "6" | "7" | "12";
};

export const heroPhoto: Photo = {
  src: "/photos/xhvh6.jpg",
  alt: "Three people seated for a filmed interview in the ETHConf media area, with a camera in the foreground and an ETHConf backdrop.",
  caption: "Interview set in the ETHConf media area",
  width: 2000,
  height: 1333,
  span: "7",
};

export const whyPhoto: Photo = {
  src: "/photos/5hhyw.jpg",
  alt: "A journalist interviewing a guest in the ETHConf media area.",
  caption: "Interview in the ETHConf media area",
  width: 2000,
  height: 1334,
  span: "5",
};

export const gallery: Photo[] = [
  { ...heroPhoto, span: "7" },
  { ...whyPhoto, span: "5" },
  {
    src: "/photos/main-stage-crowd.jpg",
    alt: "A full main stage house at ETHConf, with a speaker and the ETHConf wordmark on the screen.",
    caption: "Main stage at the Javits Center",
    width: 2000,
    height: 1333,
    span: "7",
  },
  {
    src: "/photos/fireside-main-stage.jpg",
    alt: "Two speakers in a fireside conversation on the main stage, in front of the ETHConf wordmark.",
    caption: "Fireside conversation on the main stage",
    width: 1600,
    height: 1067,
    span: "5",
  },
  {
    src: "/photos/main-hall.jpg",
    alt: "Wide view of the ETHConf hall, with attendees seated and a speaker on the main stage.",
    caption: "The hall during a main stage session",
    width: 2000,
    height: 1333,
    span: "12",
  },
  {
    src: "/photos/speaker-main-stage.jpg",
    alt: "A speaker on the ETHConf main stage, with June 2027 and New York City on the screen.",
    caption: "Speaker on the main stage",
    width: 2000,
    height: 1333,
    span: "4",
  },
  {
    src: "/photos/speaker-wordmark.jpg",
    alt: "A speaker with a microphone in front of the ETHConf wordmark.",
    caption: "Speaker in front of the ETHConf wordmark",
    width: 1600,
    height: 1067,
    span: "4",
  },
  {
    src: "/photos/panel-main-stage.jpg",
    alt: "Three panelists seated on the ETHConf main stage.",
    caption: "Panel on the main stage",
    width: 2000,
    height: 1125,
    span: "4",
  },
  {
    src: "/photos/audience-laughing.jpg",
    alt: "Attendees seated in the audience, smiling during a session.",
    caption: "Attendees in the audience",
    width: 1600,
    height: 1067,
    span: "6",
  },
  {
    src: "/photos/audience-rows.jpg",
    alt: "Rows of attendees seated during a main stage session.",
    caption: "Attendees during a main stage session",
    width: 2000,
    height: 1334,
    span: "6",
  },
  {
    src: "/photos/media-area-interview.jpg",
    alt: "Two people in armchairs talking in the ETHConf media area.",
    caption: "Conversation in the ETHConf media area",
    width: 1600,
    height: 1066,
    span: "5",
  },
  {
    src: "/photos/panel-close.jpg",
    alt: "A panelist seated on stage during a discussion.",
    caption: "Panelist on stage",
    width: 2000,
    height: 1333,
    span: "7",
  },
  {
    src: "/photos/javits-banner.jpg",
    alt: "Close view of the ETHConf banner at the Javits Center.",
    caption: "ETHConf banner at the Javits Center",
    width: 2000,
    height: 1333,
    span: "12",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "When and where is ETHConf?",
    answer: "June 14–15, 2027, at the Javits Center, 429 11th Avenue, New York, NY 10001.",
  },
  {
    question: "Can I request an interview?",
    answer: "Email media@ethglobal.com with the name of the person you’d like to interview, your outlet, the topic and your deadline.",
  },
  {
    question: "Can I use a media pass for sponsored content?",
    answer: "Media passes are for independent editorial coverage only. Paid promotions and sponsored content do not qualify.",
  },
  {
    question: "How do embargoes work?",
    answer: "If an announcement is shared under embargo, wait until the stated release time before publishing it.",
  },
  {
    question: "Can colleagues from my outlet apply too?",
    answer:
      "Submit one application for your outlet or channel. If more than one person is covering, say so in the application. We'll follow up by email with next steps.",
  },
  {
    question: "Is a media pass transferable?",
    answer: "A media pass is tied to the applicant and non-transferable. Additional passes for colleagues from the same outlet are subject to approval.",
  },
  {
    question: "Where can I find logos, photos and the press release?",
    answer: "In the ETHConf Media Kit.",
  },
];

export const cities = [
  "New York, United States",
  "Los Angeles, United States",
  "San Francisco, United States",
  "Washington, United States",
  "Chicago, United States",
  "Boston, United States",
  "Miami, United States",
  "Austin, United States",
  "Seattle, United States",
  "London, United Kingdom",
  "Paris, France",
  "Berlin, Germany",
  "Frankfurt, Germany",
  "Zurich, Switzerland",
  "Geneva, Switzerland",
  "Amsterdam, Netherlands",
  "Brussels, Belgium",
  "Dublin, Ireland",
  "Lisbon, Portugal",
  "Madrid, Spain",
  "Milan, Italy",
  "Stockholm, Sweden",
  "Copenhagen, Denmark",
  "Oslo, Norway",
  "Vienna, Austria",
  "Warsaw, Poland",
  "Dubai, United Arab Emirates",
  "Abu Dhabi, United Arab Emirates",
  "Tel Aviv, Israel",
  "Singapore, Singapore",
  "Hong Kong, Hong Kong",
  "Tokyo, Japan",
  "Seoul, South Korea",
  "Taipei, Taiwan",
  "Shanghai, China",
  "Beijing, China",
  "Mumbai, India",
  "Bengaluru, India",
  "Sydney, Australia",
  "Melbourne, Australia",
  "Toronto, Canada",
  "São Paulo, Brazil",
  "Mexico City, Mexico",
  "Buenos Aires, Argentina",
  "Lagos, Nigeria",
  "Nairobi, Kenya",
];

export const socials = [
  { label: "ETHConf on X", href: "https://x.com/ethconf" },
  { label: "ETHGlobal on LinkedIn", href: "https://www.linkedin.com/company/ethglobal/" },
  { label: "ETHGlobal on YouTube", href: "https://www.youtube.com/@ETHGlobal/playlists" },
  { label: "ETHGlobal on Instagram", href: "https://www.instagram.com/ethglobalcom/" },
] as const;
